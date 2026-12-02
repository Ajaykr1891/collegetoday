import { prisma } from "@/lib/db";

// The audit log only ever gets new rows. Never put passwords, tokens, emails or phone numbers in `detail`.

export const auditRepository = {
  add(entry: { actorId?: string | null; action: string; detail?: string }) {
    return prisma.auditLog.create({
      data: { actorId: entry.actorId ?? null, action: entry.action, detail: entry.detail?.slice(0, 190) },
      select: { id: true },
    });
  },
};
