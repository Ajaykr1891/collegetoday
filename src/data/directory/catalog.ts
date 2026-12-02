import type {
  AdmissionStatus,
  CategorySlug,
  DegreeLevel,
  DirectoryCourse,
  GenderPolicy,
  HostelInfo,
  InstitutionKind,
  Ownership,
  Stream,
} from "@/types/directory";

// Fixed vocabularies used by filters, forms and imports. Keeping them in one place means a
// filter option, a form dropdown and a CSV check can never disagree.

export const institutionKinds: InstitutionKind[] = ["College", "University", "Deemed University", "Polytechnic", "Institute"];
export const ownerships: Ownership[] = ["Private", "Private Deemed", "Government", "Government Aided", "Not provided"];
export const degreeLevels: DegreeLevel[] = ["Certificate", "Diploma", "UG", "PG", "Doctoral"];
export const hostelOptions: HostelInfo[] = ["Boys", "Girls", "Boys and girls", "None", "Not provided"];
export const genderOptions: GenderPolicy[] = ["Co-educational", "Boys only", "Girls only", "Not provided"];

export const streams: Stream[] = [
  "Engineering & Technology", "Medical & Health", "Pharmacy", "Nursing & Paramedical", "Management", "Law",
  "Arts", "Science", "Commerce", "Hospitality", "Agriculture", "Education", "Design",
];

export const admissionStatusLabels: Record<AdmissionStatus, string> = {
  OPEN: "Admissions open",
  CLOSED: "Admissions closed",
  NOT_ANNOUNCED: "Not announced",
  NOT_PROVIDED: "Not provided",
};

export const recognitionFilterOptions = [
  { value: "VERIFIED", label: "Recognition verified" },
  { value: "CLAIMED", label: "Claimed, not verified" },
  { value: "NOT_PROVIDED", label: "Not provided" },
];

/** Fee bands for the filter. `feePerYear` is in whole rupees. */
export const feeBands = [
  { value: "under-50k", label: "Under ₹50,000 a year", min: 0, max: 49_999 },
  { value: "50k-1l", label: "₹50,000 to ₹1 lakh", min: 50_000, max: 99_999 },
  { value: "1l-2l", label: "₹1 lakh to ₹2 lakh", min: 100_000, max: 199_999 },
  { value: "2l-5l", label: "₹2 lakh to ₹5 lakh", min: 200_000, max: 499_999 },
  { value: "above-5l", label: "Above ₹5 lakh", min: 500_000, max: Number.POSITIVE_INFINITY },
  { value: "not-provided", label: "Fee not provided", min: -1, max: -1 },
];

/** All 28 states and 8 union territories, so a record can be added for a state that has no listing yet. */
export const indiaStatesAndUts = [
  "Andaman & Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra & Nagar Haveli and Daman & Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir",
  "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export const entranceExams = ["JEE Main", "NEET (UG)", "NEET (PG)", "CUET (UG)", "CLAT", "CAT", "GATE"];

export const facilityOptions = [
  "Library", "Computer lab", "Science laboratories", "Sports facilities", "Canteen", "Wi-Fi campus",
  "Transport", "Auditorium", "Medical room", "Hostel", "Training hospital", "Moot court",
];

export interface CategoryMeta {
  slug: CategorySlug;
  /** Plural label, e.g. "Engineering". Pages say "Private {label} Colleges". */
  label: string;
  description: string;
}

export const categories: CategoryMeta[] = [
  { slug: "engineering", label: "Engineering", description: "Private engineering and technology colleges." },
  { slug: "medical", label: "Medical", description: "Private medical colleges and health-science institutes." },
  { slug: "dental", label: "Dental", description: "Private dental colleges." },
  { slug: "pharmacy", label: "Pharmacy", description: "Private pharmacy colleges and institutes." },
  { slug: "law", label: "Law", description: "Private law colleges and law schools." },
  { slug: "nursing", label: "Nursing", description: "Private nursing colleges and schools." },
  { slug: "paramedical", label: "Paramedical", description: "Private paramedical and allied-health institutes." },
  { slug: "management", label: "Management", description: "Private management colleges and business schools." },
  { slug: "arts-science-commerce", label: "Arts, Science and Commerce", description: "Private arts, science and commerce colleges." },
  { slug: "polytechnic", label: "Polytechnic", description: "Private polytechnic institutes offering diplomas." },
  { slug: "hotel-management", label: "Hotel Management", description: "Private hotel management and hospitality institutes." },
  { slug: "agriculture", label: "Agriculture", description: "Private agriculture colleges." },
  { slug: "teacher-education", label: "Teacher Education", description: "Private teacher education colleges." },
  { slug: "other", label: "Other", description: "Other recognised private higher education institutions." },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

/** Standard programme lengths. These describe the degree, not any one college. */
const programme = (name: string, level: DegreeLevel, stream: Stream, duration: string, entranceExam: string | null = null): DirectoryCourse => ({
  name, level, stream, duration, entranceExam, feePerYear: null,
});

export const programmes = {
  btech: programme("B.Tech", "UG", "Engineering & Technology", "4 years", "JEE Main"),
  mtech: programme("M.Tech", "PG", "Engineering & Technology", "2 years"),
  diplomaEng: programme("Diploma in Engineering", "Diploma", "Engineering & Technology", "3 years"),
  mbbs: programme("MBBS", "UG", "Medical & Health", "5.5 years including internship", "NEET (UG)"),
  bds: programme("BDS", "UG", "Medical & Health", "5 years including internship", "NEET (UG)"),
  bpharm: programme("B.Pharm", "UG", "Pharmacy", "4 years"),
  dpharm: programme("D.Pharm", "Diploma", "Pharmacy", "2 years"),
  bscNursing: programme("B.Sc Nursing", "UG", "Nursing & Paramedical", "4 years", "NEET (UG)"),
  gnm: programme("GNM Nursing", "Diploma", "Nursing & Paramedical", "3 years"),
  bmlt: programme("B.Sc Medical Lab Technology", "UG", "Nursing & Paramedical", "3 years"),
  bba: programme("BBA", "UG", "Management", "3 years"),
  mba: programme("MBA", "PG", "Management", "2 years", "CAT"),
  baLlb: programme("BA LLB", "UG", "Law", "5 years"),
  llb: programme("LLB", "UG", "Law", "3 years"),
  ba: programme("BA", "UG", "Arts", "3 years"),
  bsc: programme("B.Sc", "UG", "Science", "3 years"),
  bcom: programme("B.Com", "UG", "Commerce", "3 years"),
  msc: programme("M.Sc", "PG", "Science", "2 years"),
  bhm: programme("BHMCT", "UG", "Hospitality", "4 years"),
  bscAgri: programme("B.Sc Agriculture", "UG", "Agriculture", "4 years"),
  bed: programme("B.Ed", "UG", "Education", "2 years"),
  bdes: programme("B.Des", "UG", "Design", "4 years"),
} as const;
