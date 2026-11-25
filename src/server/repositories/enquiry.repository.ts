import { prisma } from "@/lib/db";
import type { EnquiryPayload } from "@/types";

// Repositories are the ONLY place that talks to the database (Prisma).
// Services call repositories; routes call services. This keeps the code easy
// to test and lets a future mobile app API reuse the same services.
export const enquiryRepository = {
  create(data: EnquiryPayload, source?: string) {
    // Consent is checked by the validator. It is not stored in this table yet: a
    // dedicated consent record (who, channel, text version, time) is planned.
    const { fullName, phone, email, course, city, message } = data;
    return prisma.enquiry.create({
      data: { fullName, phone, email, course, city, message, source },
      select: { id: true, createdAt: true },
    });
  },
};
