import { badRequest, fail, notConfigured, ok, payloadTooLarge, serverError, tooManyRequests } from "@/lib/api-response";
import { isSameOrigin } from "@/lib/csrf";
import { isDatabaseConfigured } from "@/lib/db";
import { clientKey, takeToken } from "@/lib/rate-limit";
import { homeFor } from "@/server/auth/access";
import { setSessionCookie } from "@/server/auth/session-cookie";
import { authService } from "@/server/services/auth.service";
import { parseLogin } from "@/server/validators/auth.validator";

// POST /api/auth/login - signs a person in and sets the session cookie.
// Flow: same-site check -> limits -> validator -> service -> repository -> database.
export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 2_000;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "FORBIDDEN", "This request is not allowed.");
  if (!isDatabaseConfigured()) return notConfigured("Sign-in");

  // 10 tries per visitor in 15 minutes, 300 for the whole site, so passwords cannot be guessed quickly.
  const visitor = takeToken(`login:${clientKey(request)}`, 10, 15 * 60_000);
  if (!visitor.allowed) return tooManyRequests(visitor.retryAfter);
  const site = takeToken("login:all", 300, 15 * 60_000);
  if (!site.allowed) return tooManyRequests(site.retryAfter);

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return payloadTooLarge();
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return badRequest("Request body must be valid JSON.");
  }

  const parsed = parseLogin(body);
  if (!parsed.ok) return badRequest("Please correct the highlighted fields.", parsed.fields);

  try {
    const result = await authService.login({ ...parsed.value, userAgent: request.headers.get("user-agent") });
    if (!result.ok) {
      // One answer for every failure (wrong email, wrong password, locked, wrong area) so nobody can learn which emails have accounts.
      return fail(401, "INVALID_CREDENTIALS", "The email or password is not correct. After 5 wrong tries an account is locked for 15 minutes.");
    }
    await setSessionCookie(result.token, result.maxAgeSeconds, request.headers.get("host"));
    return ok({ role: result.role, name: result.name, home: homeFor(result.role) });
  } catch (error) {
    console.error("Sign-in failed", error instanceof Error ? error.message : "unknown error");
    return serverError();
  }
}
