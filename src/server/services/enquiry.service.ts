import type { EnquiryPayload } from "@/types";
import { enquiryRepository, type ConsentToStore } from "@/server/repositories/enquiry.repository";

// Services hold the business rules (for example: notify a counsellor, avoid
// duplicates, assign a lead).

/**
 * What the visitor agreed to when they ticked the box on the enquiry form. The wording on screen says
 * "phone, WhatsApp, SMS or email", so one record is kept per channel. If that wording ever changes, change
 * the version here too, so we can always show which wording a person agreed to.
 */
const ENQUIRY_FORM_CONSENT: ConsentToStore = {
  channels: ["CALL", "WHATSAPP", "SMS", "EMAIL"],
  purpose: "Contact me about my admission enquiry",
  textVersion: "enquiry-form-v1",
};

export const enquiryService = {
  async create(data: EnquiryPayload, source?: string) {
    // The route has already checked the consent box; refuse anyway so nothing can be stored without it.
    if (!data.consent) throw new Error("Consent is required to store an enquiry.");
    return enquiryRepository.create(data, source, ENQUIRY_FORM_CONSENT);
  },
};
