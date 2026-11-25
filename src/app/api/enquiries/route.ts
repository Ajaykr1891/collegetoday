import { badRequest, notConfigured, ok, serverError } from "@/lib/api-response";
import { isDatabaseConfigured } from "@/lib/db";
import { parseEnquiry } from "@/server/validators/enquiry.validator";
import { enquiryService } from "@/server/services/enquiry.service";

// POST /api/enquiries - receives the website enquiry form.
// Flow: validator -> service -> repository -> database.
// Until DATABASE_URL is set it answers 503 and the website keeps using its
// built-in demo mode (see src/lib/api.ts), so nothing breaks.
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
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
    console.error("Failed to store enquiry", error);
    return serverError();
  }
}
