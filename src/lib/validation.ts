import type { EnquiryPayload } from "@/types";

export type EnquiryErrors = Partial<Record<keyof EnquiryPayload, string>>;

export const PHONE_RE = /^(?:\+91[\s-]?|0)?[6-9]\d{9}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(values: EnquiryPayload): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = values.fullName.trim();

  if (!name) errors.fullName = "Please enter your full name.";
  else if (name.length < 3) errors.fullName = "Name must be at least 3 characters.";
  else if (name.length > 100) errors.fullName = "Name must be under 100 characters.";

  const phone = values.phone.replace(/[\s-]/g, "");
  if (!phone) errors.phone = "Please enter your mobile number.";
  else if (!PHONE_RE.test(phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";

  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email.trim()) || values.email.trim().length > 190) errors.email = "Enter a valid email address.";

  if (!values.course) errors.course = "Please select a course of interest.";
  else if (values.course.length > 100) errors.course = "Course name is too long.";

  if (!values.city.trim()) errors.city = "Please enter your city.";
  else if (values.city.trim().length > 100) errors.city = "City must be under 100 characters.";

  if (values.message && values.message.length > 500)
    errors.message = "Message must be under 500 characters.";

  if (!values.consent) errors.consent = "Please tick the box so we are allowed to contact you.";

  return errors;
}

/** Shared checks so every form (enquiry, student, admin) validates the same way. */
export const isValidEmail = (v: string) => EMAIL_RE.test(v.trim());
export const isValidPhone = (v: string) => PHONE_RE.test(v.replace(/[\s-]/g, ""));
