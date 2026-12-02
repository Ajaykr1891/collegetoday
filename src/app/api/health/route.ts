import { ok } from "@/lib/api-response";
import { isDatabaseConfigured, prisma } from "@/lib/db";

// GET /api/health - a quick "is the app alive?" check for you and for the
// hosting provider. It reveals no secrets and no data: only whether the
// database is set up and answering.
export const dynamic = "force-dynamic";

type DatabaseState = "not-configured" | "ok" | "error";

async function checkDatabase(): Promise<DatabaseState> {
  if (!isDatabaseConfigured()) return "not-configured";
  try {
    // Give up after 3 seconds so a slow database cannot hang this check.
    await Promise.race([prisma.$queryRaw`SELECT 1`, new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3000))]);
    return "ok";
  } catch {
    return "error";
  }
}

export async function GET() {
  const database = await checkDatabase();
  return ok({
    status: "ok",
    time: new Date().toISOString(),
    databaseConfigured: isDatabaseConfigured(),
    database,
  });
}
