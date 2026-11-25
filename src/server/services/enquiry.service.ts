import type { EnquiryPayload } from "@/types";
import { enquiryRepository } from "@/server/repositories/enquiry.repository";

// Services hold the business rules (for example: notify a counsellor, avoid
// duplicates, assign a lead). For now creating an enquiry just stores it.
export const enquiryService = {
  async create(data: EnquiryPayload, source?: string) {
    return enquiryRepository.create(data, source);
  },
};
