// Types for the All India College Directory (UI-first; the shapes mirror what a future API will return).
// Every optional fact is `null` when it has not been provided. The UI shows "Not provided" and never guesses.

export type InstitutionKind = "College" | "University" | "Deemed University" | "Polytechnic" | "Institute";

export type Ownership = "Private" | "Private Deemed" | "Government" | "Government Aided" | "Not provided";

export type CategorySlug =
  | "engineering"
  | "medical"
  | "dental"
  | "pharmacy"
  | "law"
  | "nursing"
  | "paramedical"
  | "management"
  | "arts-science-commerce"
  | "polytechnic"
  | "hotel-management"
  | "agriculture"
  | "teacher-education"
  | "other";

export type DegreeLevel = "Certificate" | "Diploma" | "UG" | "PG" | "Doctoral";

export type Stream =
  | "Engineering & Technology"
  | "Medical & Health"
  | "Pharmacy"
  | "Nursing & Paramedical"
  | "Management"
  | "Law"
  | "Arts"
  | "Science"
  | "Commerce"
  | "Hospitality"
  | "Agriculture"
  | "Education"
  | "Design";

export type HostelInfo = "Boys" | "Girls" | "Boys and girls" | "None" | "Not provided";
export type GenderPolicy = "Co-educational" | "Boys only" | "Girls only" | "Not provided";

/** VERIFIED = a person checked it against the recorded source. Everything else is shown as unverified. */
export type VerificationStatus = "VERIFIED" | "UNVERIFIED" | "NEEDS_REVIEW" | "OUTDATED";

export type RecognitionState = "VERIFIED" | "CLAIMED" | "NOT_PROVIDED";
export type AdmissionStatus = "OPEN" | "CLOSED" | "NOT_ANNOUNCED" | "NOT_PROVIDED";

export interface DirectoryCourse {
  name: string;
  level: DegreeLevel;
  stream: Stream;
  /** Standard programme length, not a college-specific promise. */
  duration: string | null;
  entranceExam: string | null;
  /** Fee per year in rupees (whole rupees, never floating point). `null` until a verified fee is imported. */
  feePerYear: number | null;
}

export interface Recognition {
  body: string;
  state: RecognitionState;
  /** Where the recognition was read from. Required before it can be VERIFIED. */
  evidence: string | null;
}

export interface SourceRecord {
  name: string;
  url: string | null;
  /** Date the source was published or downloaded (YYYY-MM-DD). */
  date: string | null;
}

export interface DirectoryCollege {
  id: string;
  slug: string;
  name: string;
  kind: InstitutionKind;
  ownership: Ownership;
  categories: CategorySlug[];
  state: string;
  city: string;
  district: string | null;
  address: string | null;
  pincode: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  aisheCode: string | null;
  affiliatingUniversity: string | null;
  courses: DirectoryCourse[];
  eligibilityNote: string | null;
  admissionProcess: string[];
  facilities: string[];
  hostel: HostelInfo;
  gender: GenderPolicy;
  recognition: Recognition[];
  admissionStatus: AdmissionStatus;
  /** Only verified, sourced placement facts may be stored here. `null` = nothing published. */
  placementNote: string | null;
  logo: string | null;
  cover: string | null;
  gallery: string[];
  active: boolean;
  /** True for fictional records used to preview the layout. Removed when real data arrives. */
  isDemo: boolean;
  verification: {
    status: VerificationStatus;
    source: SourceRecord | null;
    verifiedOn: string | null;
    verifiedBy: string | null;
  };
  /** Last time anyone edited the record (YYYY-MM-DD). */
  updatedOn: string;
}

export interface DirectoryFilters {
  q: string;
  state: string;
  city: string;
  district: string;
  kind: string;
  ownership: string;
  university: string;
  course: string;
  level: string;
  stream: string;
  fee: string;
  hostel: string;
  gender: string;
  recognition: string;
  exam: string;
  admission: string;
}

export type DirectorySort = "name" | "city" | "course" | "fees" | "updated";
