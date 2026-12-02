import { prisma } from "@/lib/db";

// A session row is one signed-in browser. The cookie token is never stored, only its SHA-256 fingerprint.

export const sessionRepository = {
  create(data: { userId: string; tokenHash: string; expiresAt: Date; userAgent: string | null }) {
    return prisma.session.create({ data, select: { id: true } });
  },

  /** The session with the person it belongs to, or null if there is no such session. */
  findWithUser(tokenHash: string) {
    return prisma.session.findUnique({
      where: { tokenHash },
      select: {
        id: true,
        expiresAt: true,
        lastSeenAt: true,
        user: { select: { id: true, name: true, email: true, phone: true, role: true, status: true } },
      },
    });
  },

  touch(id: string) {
    return prisma.session.update({ where: { id }, data: { lastSeenAt: new Date() }, select: { id: true } });
  },

  deleteByTokenHash(tokenHash: string) {
    return prisma.session.deleteMany({ where: { tokenHash } });
  },

  deleteById(id: string) {
    return prisma.session.deleteMany({ where: { id } });
  },

  deleteExpired(now: Date) {
    return prisma.session.deleteMany({ where: { expiresAt: { lt: now } } });
  },
};
