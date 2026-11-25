import type { EnquiryPayload } from "@/types";

/**
 * API boundary. Phase 1 has no backend, so this simulates a network call.
 * In Phase 2, set NEXT_PUBLIC_API_BASE_URL and replace the body with a
 * real fetch; the form component does not need to change. The same client
 * can be shared with the future mobile app.
 */
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

/** `delivered` is true only when the enquiry really reached a server. */
export async function submitEnquiry(payload: EnquiryPayload): Promise<{ ok: true; delivered: boolean }> {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to submit enquiry");
    return { ok: true, delivered: true };
  }
  // Preview mode: nothing is sent. The form says so honestly.
  await new Promise((r) => setTimeout(r, 600));
  return { ok: true, delivered: false };
}
