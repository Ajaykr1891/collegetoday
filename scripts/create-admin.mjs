// Creates a staff account (administrator or counsellor), or sets a new password for an existing one.
//
//   npm run admin:create -- --email you@example.com --name "Your Name"
//   npm run admin:create -- --email you@example.com --name "Your Name" --role COUNSELLOR
//   npm run admin:create -- --email you@example.com --reset-password
//
// The password is typed into the terminal when asked. It is not shown on screen, not saved in any file and not
// put in the command. Staff accounts can only be made this way (or later by an administrator), never through the website.
//
// The database it uses is the DATABASE_URL in your .env (or in the server's environment).
// Only for automated tests: if there is no keyboard, the password is read from the CT_ADMIN_PASSWORD environment variable.

import { randomBytes, scrypt } from "node:crypto";
import { PrismaClient } from "@prisma/client";

// Same steps as src/lib/password.ts (this script runs on plain Node). If you change one, change the other.
const KEY_LENGTH = 64;
const COST = { N: 32768, r: 8, p: 3 };

const hashPassword = (password) =>
  new Promise((resolve, reject) => {
    const salt = randomBytes(16);
    scrypt(password.normalize("NFKC"), salt, KEY_LENGTH, { ...COST, maxmem: 128 * 1024 * 1024 }, (error, key) => {
      if (error) return reject(error);
      resolve(["scrypt", COST.N, COST.r, COST.p, salt.toString("base64"), key.toString("base64")].join("$"));
    });
  });

const args = process.argv.slice(2);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const email = (option("email") ?? "").trim().toLowerCase();
const name = (option("name") ?? "").trim();
const role = (option("role") ?? "ADMIN").toUpperCase();
const reset = args.includes("--reset-password");

const stop = (message) => {
  console.error(`\n${message}\n`);
  process.exit(1);
};

if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 190) stop('Please give a valid email, for example: --email you@example.com');
if (!["ADMIN", "COUNSELLOR"].includes(role)) stop("--role must be ADMIN or COUNSELLOR.");
if (!reset && name.length < 3) stop('Please give the person\'s name, for example: --name "Your Name"');
const COMMON = new Set(["password", "password123", "123456789012", "qwertyuiop12", "admin@123456", "welcome12345", "collegetoday", "college@today"]);
const weakness = (password) => {
  if (password.length < 12) return "Use at least 12 characters. Staff accounts can see students' details.";
  if (password.length > 128) return "Use at most 128 characters.";
  if (COMMON.has(password.toLowerCase()) || /^(.)\1+$/.test(password)) return "That password is too easy to guess.";
  if (password.toLowerCase().includes(email.split("@")[0]) && email.split("@")[0].length >= 4) return "The password should not contain your email name.";
  return null;
};

/** Reads a line from the keyboard without showing what is typed. */
const askHidden = (question) =>
  new Promise((resolve) => {
    process.stdout.write(question);
    const stdin = process.stdin;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    let value = "";
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\r" || ch === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          process.stdout.write("\n");
          return resolve(value);
        }
        if (ch === "\u0003") {
          process.stdout.write("\n");
          process.exit(1);
        }
        if (ch === "\u007f" || ch === "\b") value = value.slice(0, -1);
        else value += ch;
      }
    };
    stdin.on("data", onData);
  });

async function readPassword() {
  if (process.stdin.isTTY) {
    const first = await askHidden("New password (typing is hidden): ");
    const problem = weakness(first);
    if (problem) stop(problem);
    const second = await askHidden("Type it again: ");
    if (first !== second) stop("The two passwords were not the same. Nothing was changed.");
    return first;
  }
  const fromEnv = process.env.CT_ADMIN_PASSWORD;
  if (!fromEnv) stop("No keyboard found and CT_ADMIN_PASSWORD is not set.");
  const problem = weakness(fromEnv);
  if (problem) stop(problem);
  return fromEnv;
}

const prisma = new PrismaClient();

try {
  const existing = await prisma.user.findUnique({ where: { email }, select: { id: true, role: true } });

  if (reset) {
    if (!existing) stop("No account has that email.");
    const passwordHash = await hashPassword(await readPassword());
    await prisma.$transaction([
      prisma.user.update({ where: { id: existing.id }, data: { passwordHash, failedLoginCount: 0, lockedUntil: null, status: "ACTIVE" } }),
      prisma.session.deleteMany({ where: { userId: existing.id } }), // everyone signed in with the old password is signed out
      prisma.auditLog.create({ data: { actorId: existing.id, action: "PASSWORD_RESET_BY_SCRIPT" } }),
    ]);
    console.log(`\nDone. The password for ${email} was changed and all its sign-ins were ended.\n`);
  } else {
    if (existing) stop("An account with that email already exists. To set a new password use --reset-password.");
    const passwordHash = await hashPassword(await readPassword());
    const user = await prisma.user.create({ data: { email, name, role, passwordHash, termsAcceptedAt: new Date() }, select: { id: true } });
    await prisma.auditLog.create({ data: { actorId: user.id, action: "STAFF_CREATED_BY_SCRIPT", detail: `role ${role}` } });
    console.log(`\nDone. ${role === "ADMIN" ? "Administrator" : "Counsellor"} account created for ${email}.\nYou can sign in at /admin/login.\n`);
  }
} finally {
  await prisma.$disconnect();
}
