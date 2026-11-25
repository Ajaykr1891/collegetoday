// Shared domain types. These mirror the shapes a future REST/GraphQL API
// (and the student mobile app) will return, so swapping the static data in
// `src/data` for API calls later requires no component changes.

export type CollegeType = "Private" | "Government" | "Deemed" | "Central" | "Other";

export interface College {
  slug: string;
  name: string;
  city: string;
  state: string;
  type: CollegeType;
  /** Optional: imported rows usually have no photo. */
  image?: string;
  courses: string[];
  /** Short, non-statistical description of the college's focus. */
  focus?: string;
  /** True while the entry is demo data rather than verified information. */
  sample?: boolean;
  /** Official website, when known. */
  website?: string;
  /** Where an imported row came from (e.g. an official list). */
  source?: string;
}

export interface Course {
  slug: string;
  /** Words used to match DEMO college listings (e.g. "MBA"). */
  searchTerms: string[];
  name: string;
  short: string;
  duration: string;
  eligibility: string;
  icon: "cpu" | "briefcase" | "stethoscope" | "scale" | "palette" | "flask" | "landmark" | "plane";
  careers: string[];
  popular: boolean;
}

export interface Testimonial {
  name: string;
  course: string;
  college: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  city: string;
  message?: string;
  /** The student agreed to be contacted (see Privacy Policy). Must be true to submit. */
  consent: boolean;
}
