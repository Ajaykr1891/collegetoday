import { badRequest, fail, notConfigured, ok, payloadTooLarge, serverError, tooManyRequests } from "@/lib/api-response";
import { isSameOrigin } from "@/lib/csrf";
import { isDatabaseConfigured } from "@/lib/db";
import { clientKey, takeToken } from "@/lib/rate-limit";
import { setSessionCookie } from "@/server/auth/session-cookie";
import { authService } from "@/server/services/auth.service";
import { parseStudentRegistration } from "@/server/validators/auth.validator";

// POST /api/auth/register - creates a STUDENT account and signs the student in.
// Only students can register here. Staff accounts are created by an administrator, never through this route.
export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 3_000;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "FORBIDDEN", "This request is not allowed.");
  if (!isDatabaseConfigured()) return notConfigured("Registration");

  const visitor = takeToken(`register:${clientKey(request)}`, 5, 60 * 60_000);
  if (!visitor.allowed) return tooManyRequests(visitor.retryAfter);
  const site = takeToken("register:all", 100, 60 * 60_000);
  if (!site.allowed) return tooManyRequests(site.retryAfter);

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return payloadTooLarge();
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return badRequest("Request body must be valid JSON.");
  }

  const parsed = parseStudentRegistration(body);
  if (!parsed.ok) return badRequest("Please correct the highlighted fields.", parsed.fields);

  try {
    const result = await authService.registerStudent({ ...parsed.value, userAgent: request.headers.get("user-agent") });
    if (!result.ok) return fail(409, "EMAIL_IN_USE", "An account with this email already exists. Try logging in instead.");
    await setSessionCookie(result.token, result.maxAgeSeconds, request.headers.get("host"));
    return ok({ role: "STUDENT", home: "/student" }, 201);
  } catch (error) {
    console.error("Registration failed", error instanceof Error ? error.message : "unknown error");
    return serverError();
  }
}
