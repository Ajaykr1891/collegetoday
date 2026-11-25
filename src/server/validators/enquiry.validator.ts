import type { EnquiryPayload } from "@/types";
import { validateEnquiry } from "@/lib/validation";

/**
 * Validates untrusted JSON from the browser. The same rules the form uses are
 * re-checked on the server, because browser checks can always be bypassed.
 */
export function parseEnquiry(
  body: unknown,
): { ok: true; value: EnquiryPayload } | { ok: false; fields: Record<string, string> } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, fields: { _: "Request body must be a JSON object." } };
  }
  const b = body as Record<string, unknown>;
  const str = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");

  const value: EnquiryPayload = {
    fullName: str("fullName"),
    phone: str("phone"),
    email: str("email"),
    course: str("course"),
    city: str("city"),
    message: str("message") || undefined,
    consent: b.consent === true,
  };

  const errors = validateEnquiry(value);
  const fields = Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as Record<string, string>;
  return Object.keys(fields).length ? { ok: false, fields } : { ok: true, value };
}
