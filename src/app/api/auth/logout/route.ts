import { fail, ok, serverError } from "@/lib/api-response";
import { isSameOrigin } from "@/lib/csrf";
import { isDatabaseConfigured } from "@/lib/db";
import { clearSessionCookie, readSessionToken } from "@/server/auth/session-cookie";
import { authService } from "@/server/services/auth.service";

// POST /api/auth/logout - ends this browser's session (the row is deleted, so the old cookie stops working).
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "FORBIDDEN", "This request is not allowed.");

  try {
    if (isDatabaseConfigured()) {
      const token = await readSessionToken();
      const user = await authService.getSessionUser(token);
      await authService.logout(token, user?.id);
    }
    await clearSessionCookie();
    return ok({ signedOut: true });
  } catch (error) {
    console.error("Sign-out failed", error instanceof Error ? error.message : "unknown error");
    return serverError();
  }
}
