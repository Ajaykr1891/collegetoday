import { fail, ok } from "@/lib/api-response";
import { getCurrentUser } from "@/server/auth/current-user";

// GET /api/auth/me - who is signed in? Used by the website and by a future mobile app.
// Shows only the person's own name and role. Never sent to any cache.
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return fail(401, "NOT_SIGNED_IN", "You are not signed in.");
  const response = ok({ name: user.name, role: user.role });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
