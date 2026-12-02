import type { Role } from "@prisma/client";
import { prisma } from "@/lib/db";

// Only repositories talk to the database. Emails are always stored and searched in lower case.

const authFields = {
  id: true,
  name: true,
  email: true,
  role: true,
  status: true,
  passwordHash: true,
  failedLoginCount: true,
  lockedUntil: true,
} as const;

export const userRepository = {
  findForLogin(email: string) {
    return prisma.user.findUnique({ where: { email }, select: authFields });
  },

  emailExists(email: string) {
    return prisma.user.count({ where: { email } }).then((n) => n > 0);
  },

  createStudent(data: { name: string; email: string; phone: string; passwordHash: string }) {
    return prisma.user.create({
      data: { ...data, role: "STUDENT" satisfies Role, termsAcceptedAt: new Date() },
      select: { id: true },
    });
  },

  /** Counts a wrong password. After `maxFailures` in a row the account is locked until `lockUntil`. */
  async recordFailedLogin(userId: string, maxFailures: number, lockUntil: Date) {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { failedLoginCount: { increment: 1 } },
      select: { failedLoginCount: true },
    });
    if (user.failedLoginCount >= maxFailures) {
      await prisma.user.update({ where: { id: userId }, data: { lockedUntil: lockUntil, failedLoginCount: 0 } });
      return true;
    }
    return false;
  },

  recordSuccessfulLogin(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: new Date() },
      select: { id: true },
    });
  },
};
