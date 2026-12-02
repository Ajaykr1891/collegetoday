import type { ConsentChannel } from "@prisma/client";
import { prisma } from "@/lib/db";
import type { EnquiryPayload } from "@/types";

// Repositories are the ONLY place that talks to the database (Prisma).
// Services call repositories; routes call services. This keeps the code easy
// to test and lets a future mobile app API reuse the same services.

export interface ConsentToStore {
  channels: ConsentChannel[];
  purpose: string;
  textVersion: string;
}

export const enquiryRepository = {
  /** Saves the enquiry and its consent records together: either all of it is stored or none of it. */
  create(data: EnquiryPayload, source: string | undefined, consent: ConsentToStore) {
    const { fullName, phone, email, course, city, message } = data;
    return prisma.enquiry.create({
      data: {
        fullName,
        phone,
        email,
        course,
        city,
        message,
        source,
        consents: {
          create: consent.channels.map((channel) => ({
            channel,
            purpose: consent.purpose,
            textVersion: consent.textVersion,
            source,
          })),
        },
      },
      select: { id: true, createdAt: true },
    });
  },
};
