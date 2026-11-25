import { ok } from "@/lib/api-response";
import { isDatabaseConfigured } from "@/lib/db";

// GET /api/health - a quick "is the app alive?" check for you and for the
// hosting provider. It never touches the database or reveals secrets.
export const dynamic = "force-dynamic";

export function GET() {
  return ok({
    status: "ok",
    time: new Date().toISOString(),
    databaseConfigured: isDatabaseConfigured(),
  });
}
