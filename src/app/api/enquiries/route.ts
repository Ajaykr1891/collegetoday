import { badRequest, notConfigured, ok, payloadTooLarge, serverError, tooManyRequests } from "@/lib/api-response";
import { isDatabaseConfigured } from "@/lib/db";
import { clientKey, takeToken } from "@/lib/rate-limit";
import { parseEnquiry } from "@/server/validators/enquiry.validator";
import { enquiryService } from "@/server/services/enquiry.service";

// POST /api/enquiries - receives the website enquiry form.
// Flow: limits -> validator -> service -> repository -> database.
// Until DATABASE_URL is set it answers 503 and the website keeps using its
// built-in demo mode (see src/lib/api.ts), so nothing breaks.
export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 10_000;
// Per visitor: 5 enquiries an hour. Whole site: 300 an hour, so a flood from many addresses cannot fill the database.
const PER_VISITOR = { max: 5, windowMs: 60 * 60 * 1000 };
const WHOLE_SITE = { max: 300, windowMs: 60 * 60 * 1000 };

export async function POST(request: Request) {
  const visitor = takeToken(`enquiry:${clientKey(request)}`, PER_VISITOR.max, PER_VISITOR.windowMs);
  if (!visitor.allowed) return tooManyRequests(visitor.retryAfter);
  const site = takeToken("enquiry:all", WHOLE_SITE.max, WHOLE_SITE.windowMs);
  if (!site.allowed) return tooManyRequests(site.retryAfter);

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return payloadTooLarge();

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return badRequest("Request body must be valid JSON.");
  }

  const parsed = parseEnquiry(body);
  if (!parsed.ok) return badRequest("Please correct the highlighted fields.", parsed.fields);

  if (!isDatabaseConfigured()) return notConfigured("The database");

  try {
    const created = await enquiryService.create(parsed.value, "website");
    return ok({ id: created.id }, 201);
  } catch (error) {
    // Details stay in the server log only. The visitor never sees them.
    console.error("Failed to store enquiry", error instanceof Error ? error.message : "unknown error");
    return serverError();
  }
}
