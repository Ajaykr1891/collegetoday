import { createHash, randomBytes } from "node:crypto";
import type { Role } from "@prisma/client";
import { DUMMY_HASH, hashPassword, verifyPassword } from "@/lib/password";
import { auditRepository } from "@/server/repositories/audit.repository";
import { sessionRepository } from "@/server/repositories/session.repository";
import { userRepository } from "@/server/repositories/user.repository";

// Sign-in rules live here. Routes call these functions; only repositories touch the database.

export type Area = "staff" | "student";
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const MAX_FAILURES = 5; // wrong passwords in a row before the account is locked
const LOCK_FOR = 15 * MINUTE;
const TOUCH_EVERY = 5 * MINUTE; // how often "last seen" is refreshed

// Staff sessions are short because staff can see everyone's details. A session ends after `absolute` however
// busy the person is, and after `idle` without use.
const RULES = {
  staff: { absolute: 12 * HOUR, idle: 2 * HOUR },
  student: { absolute: 14 * DAY, idle: 7 * DAY },
} as const;

const ruleFor = (role: Role) => (role === "STUDENT" ? RULES.student : RULES.staff);
const areaFor = (role: Role): Area => (role === "STUDENT" ? "student" : "staff");

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
const newToken = () => randomBytes(32).toString("base64url");

async function startSession(userId: string, role: Role, userAgent: string | null) {
  const token = newToken();
  const rule = ruleFor(role);
  await sessionRepository.create({
    userId,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + rule.absolute),
    userAgent: userAgent?.slice(0, 180) ?? null,
  });
  // Tidy up finished sessions now and then so the table stays small.
  if (Math.random() < 0.05) await sessionRepository.deleteExpired(new Date());
  return { token, maxAgeSeconds: Math.floor(rule.absolute / 1000) };
}

export type LoginResult =
  | { ok: true; token: string; maxAgeSeconds: number; role: Role; name: string }
  | { ok: false; reason: "invalid" | "locked" };

export const authService = {
  async login(input: { email: string; password: string; area: Area; userAgent: string | null }): Promise<LoginResult> {
    const user = await userRepository.findForLogin(input.email);

    // Always check a password, even for an unknown email, so every answer takes about the same time.
    const passwordOk = await verifyPassword(input.password, user?.passwordHash ?? DUMMY_HASH);

    if (!user || !user.passwordHash || user.status !== "ACTIVE") {
      await auditRepository.add({ action: "LOGIN_FAILED", detail: "no usable account" });
      return { ok: false, reason: "invalid" };
    }
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      await auditRepository.add({ actorId: user.id, action: "LOGIN_BLOCKED", detail: "account locked" });
      return { ok: false, reason: "locked" };
    }
    if (!passwordOk) {
      const locked = await userRepository.recordFailedLogin(user.id, MAX_FAILURES, new Date(Date.now() + LOCK_FOR));
      await auditRepository.add({ actorId: user.id, action: locked ? "ACCOUNT_LOCKED" : "LOGIN_FAILED", detail: "wrong password" });
      return { ok: false, reason: "invalid" };
    }
    // Right password, wrong door (for example a student on the staff page): refuse without counting a failure.
    if (areaFor(user.role) !== input.area) {
      await auditRepository.add({ actorId: user.id, action: "LOGIN_WRONG_AREA", detail: `role ${user.role}` });
      return { ok: false, reason: "invalid" };
    }

    await userRepository.recordSuccessfulLogin(user.id);
    const session = await startSession(user.id, user.role, input.userAgent);
    await auditRepository.add({ actorId: user.id, action: "LOGIN_SUCCESS", detail: `role ${user.role}` });
    return { ok: true, ...session, role: user.role, name: user.name };
  },

  /** The person behind a cookie token, or null if the session is missing, expired, idle too long, or the account is disabled. */
  async getSessionUser(token: string | undefined): Promise<SessionUser | null> {
    if (!token) return null;
    const session = await sessionRepository.findWithUser(hashToken(token));
    if (!session) return null;

    const now = Date.now();
    const rule = ruleFor(session.user.role);
    const finished =
      session.expiresAt.getTime() <= now || now - session.lastSeenAt.getTime() > rule.idle || session.user.status !== "ACTIVE";
    if (finished) {
      await sessionRepository.deleteById(session.id);
      return null;
    }
    if (now - session.lastSeenAt.getTime() > TOUCH_EVERY) await sessionRepository.touch(session.id);

    const { id, name, email, phone, role } = session.user;
    return { id, name, email, phone, role };
  },

  async logout(token: string | undefined, actorId?: string) {
    if (token) await sessionRepository.deleteByTokenHash(hashToken(token));
    await auditRepository.add({ actorId, action: "LOGOUT" });
  },

  async registerStudent(input: { name: string; email: string; phone: string; password: string; userAgent: string | null }) {
    if (await userRepository.emailExists(input.email)) return { ok: false as const, reason: "exists" as const };

    const passwordHash = await hashPassword(input.password);
    let created: { id: string };
    try {
      created = await userRepository.createStudent({ name: input.name, email: input.email, phone: input.phone, passwordHash });
    } catch {
      // Two sign-ups with the same email at the same moment: the database refuses the second one.
      return { ok: false as const, reason: "exists" as const };
    }
    await auditRepository.add({ actorId: created.id, action: "STUDENT_REGISTERED" });
    const session = await startSession(created.id, "STUDENT", input.userAgent);
    return { ok: true as const, ...session };
  },
};
