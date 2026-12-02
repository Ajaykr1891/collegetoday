import { slugify } from "@/lib/slug";
import { programmes as p } from "./catalog";
import type {
  CategorySlug,
  DirectoryCollege,
  DirectoryCourse,
  GenderPolicy,
  HostelInfo,
  InstitutionKind,
  Ownership,
  VerificationStatus,
} from "@/types/directory";

// DEMO RECORDS ONLY. Every institution below is fictional (names start with "Sample") and exists to
// preview the layout. By rule these records carry NO fees, AISHE codes, accreditation, placement
// figures, rankings, admission dates, phone numbers or e-mail addresses: those stay `null`
// ("Not provided") until a real, sourced record replaces them.

const DEMO_SOURCE = { name: "Demo data (not a real source)", url: null, date: "2026-10-01" };
const STEPS = [
  "Check that you meet the eligibility for your course.",
  "Apply through the college's official admission form or the relevant counselling.",
  "Submit your documents for verification.",
  "Pay fees only through official channels and keep every receipt.",
];
const ELIGIBILITY = "Sample text (DEMO): the usual qualification for this level. Confirm exact eligibility with the college.";

interface Seed {
  n: number;
  name: string;
  kind?: InstitutionKind;
  ownership?: Ownership;
  categories: CategorySlug[];
  state: string;
  city: string;
  district: string;
  courses: DirectoryCourse[];
  hostel?: HostelInfo;
  gender?: GenderPolicy;
  facilities?: string[];
  affiliatingUniversity?: string;
  status?: VerificationStatus;
  sourceDate?: string;
  active?: boolean;
  noDetail?: boolean;
  updatedOn?: string;
}

const make = (s: Seed): DirectoryCollege => {
  const verified = s.status === "VERIFIED";
  return {
    id: `DIR-D${String(s.n).padStart(2, "0")}`,
    slug: slugify(s.name),
    name: s.name,
    kind: s.kind ?? "College",
    ownership: s.ownership ?? "Private",
    categories: s.categories,
    state: s.state,
    city: s.city,
    district: s.district,
    address: null,
    pincode: null,
    phone: null,
    email: null,
    website: null,
    aisheCode: null,
    affiliatingUniversity: s.affiliatingUniversity ?? null,
    courses: s.courses,
    eligibilityNote: s.noDetail ? null : ELIGIBILITY,
    admissionProcess: s.noDetail ? [] : STEPS,
    facilities: s.noDetail ? [] : s.facilities ?? ["Library", "Computer lab", "Canteen"],
    hostel: s.hostel ?? "Not provided",
    gender: s.gender ?? "Co-educational",
    recognition: [],
    admissionStatus: "NOT_ANNOUNCED",
    placementNote: null,
    logo: null,
    cover: null,
    gallery: [],
    active: s.active ?? true,
    isDemo: true,
    verification: {
      status: s.status ?? "UNVERIFIED",
      source: { ...DEMO_SOURCE, date: s.sourceDate ?? DEMO_SOURCE.date },
      verifiedOn: verified ? "2026-10-15" : null,
      verifiedBy: verified ? "Demo Admin" : null,
    },
    updatedOn: s.updatedOn ?? "2026-11-10",
  };
};

const PUB = "Sample Public University (Demo)";
const TECH = "Sample State Technical University (Demo)";

const seeds: DirectoryCollege[] = [
  make({ n: 1, name: "Sample Ganga Valley Institute of Technology", categories: ["engineering"], state: "Bihar", city: "Patna", district: "Patna", courses: [p.btech, p.mtech], hostel: "Boys and girls", affiliatingUniversity: PUB, facilities: ["Library", "Computer lab", "Hostel", "Wi-Fi campus"], updatedOn: "2026-11-18" }),
  make({ n: 2, name: "Sample Lakeview Medical College", categories: ["medical"], state: "Uttar Pradesh", city: "Lucknow", district: "Lucknow", courses: [p.mbbs], hostel: "Boys and girls", status: "VERIFIED", facilities: ["Library", "Training hospital", "Hostel", "Medical room"], updatedOn: "2026-11-20" }),
  make({ n: 3, name: "Sample Pink City Business School", categories: ["management"], state: "Rajasthan", city: "Jaipur", district: "Jaipur", courses: [p.bba, p.mba], hostel: "Boys and girls", facilities: ["Library", "Computer lab", "Auditorium"] }),
  make({ n: 4, name: "Sample Deccan Pharmacy Institute", categories: ["pharmacy"], state: "Maharashtra", city: "Pune", district: "Pune", courses: [p.bpharm, p.dpharm], hostel: "Girls", status: "NEEDS_REVIEW", facilities: ["Library", "Science laboratories", "Hostel"] }),
  make({ n: 5, name: "Sample Metro Law College", categories: ["law"], state: "Karnataka", city: "Bengaluru", district: "Bengaluru Urban", courses: [p.baLlb, p.llb], hostel: "None", affiliatingUniversity: PUB, facilities: ["Library", "Moot court", "Wi-Fi campus"] }),
  make({ n: 6, name: "Sample Care Nursing College", categories: ["nursing"], state: "Telangana", city: "Hyderabad", district: "Hyderabad", courses: [p.bscNursing, p.gnm], hostel: "Girls", gender: "Girls only", facilities: ["Library", "Training hospital", "Hostel"] }),
  make({ n: 7, name: "Sample Coastal Polytechnic", kind: "Polytechnic", categories: ["polytechnic"], state: "Tamil Nadu", city: "Chennai", district: "Chennai", courses: [p.diplomaEng], hostel: "Boys", facilities: ["Library", "Computer lab", "Sports facilities"] }),
  make({ n: 8, name: "Sample Eastern Arts and Commerce College", categories: ["arts-science-commerce"], state: "West Bengal", city: "Kolkata", district: "Kolkata", courses: [p.ba, p.bcom, p.bsc], hostel: "None", noDetail: true }),
  make({ n: 9, name: "Sample Sabarmati Private University", kind: "University", categories: ["engineering", "management", "arts-science-commerce"], state: "Gujarat", city: "Ahmedabad", district: "Ahmedabad", courses: [p.btech, p.mba, p.bba, p.bsc], hostel: "Boys and girls", status: "VERIFIED", facilities: ["Library", "Computer lab", "Hostel", "Auditorium", "Sports facilities"], updatedOn: "2026-11-22" }),
  make({ n: 10, name: "Sample Narmada Deemed University", kind: "Deemed University", ownership: "Private Deemed", categories: ["engineering", "management"], state: "Madhya Pradesh", city: "Bhopal", district: "Bhopal", courses: [p.btech, p.mba], hostel: "Boys and girls" }),
  make({ n: 11, name: "Sample Capital Hotel Management Institute", kind: "Institute", categories: ["hotel-management"], state: "Chandigarh", city: "Chandigarh", district: "Chandigarh", courses: [p.bhm], hostel: "Boys and girls", facilities: ["Library", "Canteen", "Hostel"] }),
  make({ n: 12, name: "Sample Mahanadi Agriculture College", categories: ["agriculture"], state: "Odisha", city: "Bhubaneswar", district: "Khordha", courses: [p.bscAgri], hostel: "Boys", gender: "Boys only", facilities: ["Library", "Science laboratories", "Hostel"] }),
  make({ n: 13, name: "Sample Doon Teacher Education College", categories: ["teacher-education"], state: "Uttarakhand", city: "Dehradun", district: "Dehradun", courses: [p.bed], hostel: "None" }),
  make({ n: 14, name: "Sample Brahmaputra Dental College", categories: ["dental", "medical"], state: "Assam", city: "Guwahati", district: "Kamrup Metropolitan", courses: [p.bds], hostel: "Boys and girls", status: "NEEDS_REVIEW", facilities: ["Library", "Training hospital", "Hostel"] }),
  make({ n: 15, name: "Sample Ranchi Paramedical Institute", kind: "Institute", categories: ["paramedical"], state: "Jharkhand", city: "Ranchi", district: "Ranchi", courses: [p.bmlt], hostel: "None", noDetail: true }),
  make({ n: 16, name: "Sample Backwater Institute of Technology", categories: ["engineering"], state: "Kerala", city: "Kochi", district: "Ernakulam", courses: [p.btech], hostel: "Boys and girls", status: "OUTDATED", sourceDate: "2021-03-01", updatedOn: "2021-04-12" }),
  make({ n: 17, name: "Sample Aravali Private University", kind: "University", categories: ["engineering", "law", "management"], state: "Haryana", city: "Gurugram", district: "Gurugram", courses: [p.btech, p.baLlb, p.mba], hostel: "Boys and girls", facilities: ["Library", "Computer lab", "Moot court", "Hostel", "Transport"] }),
  make({ n: 18, name: "Sample Konkan Design and Hospitality Institute", kind: "Institute", categories: ["other", "hotel-management"], state: "Goa", city: "Panaji", district: "North Goa", courses: [p.bdes, p.bhm], hostel: "None" }),
  make({ n: 19, name: "Sample Chinar Management College", categories: ["management"], state: "Jammu & Kashmir", city: "Srinagar", district: "Srinagar", courses: [p.bba, p.mba], hostel: "Boys and girls" }),
  make({ n: 20, name: "Sample Vindhya Institute of Engineering", categories: ["engineering"], state: "Madhya Pradesh", city: "Indore", district: "Indore", courses: [p.btech], hostel: "Boys", affiliatingUniversity: TECH }),
  make({ n: 21, name: "Sample Orange City Institute of Management", categories: ["management"], state: "Maharashtra", city: "Nagpur", district: "Nagpur", courses: [p.mba], hostel: "None", affiliatingUniversity: "Sample Rashtra University (Demo)" }),
  // The next two are deliberate near-duplicates so the admin Duplicate Detection screen has something to show.
  make({ n: 22, name: "Sample Noida Institute of Engineering", categories: ["engineering"], state: "Uttar Pradesh", city: "Noida", district: "Gautam Buddh Nagar", courses: [p.btech, p.mtech], hostel: "Boys and girls", status: "NEEDS_REVIEW" }),
  make({ n: 23, name: "Sample Noida Engineering Institute", categories: ["engineering"], state: "Uttar Pradesh", city: "Noida", district: "Gautam Buddh Nagar", courses: [p.btech], hostel: "Boys and girls", noDetail: true, updatedOn: "2026-09-02" }),
  make({ n: 24, name: "Sample Patna Law College", categories: ["law"], state: "Bihar", city: "Patna", district: "Patna", courses: [p.llb], hostel: "None" }),
  make({ n: 25, name: "Sample Patna Law College.", categories: ["law"], state: "Bihar", city: "Patna", district: "Patna", courses: [p.llb, p.baLlb], hostel: "None", noDetail: true, updatedOn: "2026-08-14" }),
  make({ n: 26, name: "Sample Coimbatore Arts and Science College", categories: ["arts-science-commerce"], state: "Tamil Nadu", city: "Coimbatore", district: "Coimbatore", courses: [p.bsc, p.bcom, p.ba, p.msc], hostel: "Girls", gender: "Girls only", active: false }),
  make({ n: 27, name: "Sample Lotus Nursing and Paramedical College", categories: ["nursing", "paramedical"], state: "Bihar", city: "Patna", district: "Patna", courses: [p.bscNursing, p.bmlt], hostel: "Girls", gender: "Girls only", facilities: ["Library", "Training hospital", "Hostel"] }),
  make({ n: 28, name: "Sample Thar Polytechnic College", kind: "Polytechnic", categories: ["polytechnic"], state: "Rajasthan", city: "Jaipur", district: "Jaipur", courses: [p.diplomaEng], hostel: "Boys and girls" }),
  make({ n: 29, name: "Sample Hill View University", kind: "University", categories: ["arts-science-commerce", "teacher-education"], state: "Uttarakhand", city: "Dehradun", district: "Dehradun", courses: [p.ba, p.bsc, p.bed, p.msc], hostel: "Boys and girls", facilities: ["Library", "Science laboratories", "Hostel", "Sports facilities"] }),
  make({ n: 30, name: "Sample Tech Park Medical Sciences University", kind: "Deemed University", ownership: "Private Deemed", categories: ["medical", "nursing", "pharmacy"], state: "Karnataka", city: "Bengaluru", district: "Bengaluru Urban", courses: [p.mbbs, p.bpharm, p.bscNursing], hostel: "Boys and girls", facilities: ["Library", "Training hospital", "Hostel", "Medical room"] }),
];

// Slugs are the page addresses, so they must be unique even when two names differ only by punctuation.
const seen = new Set<string>();
export const directoryColleges: DirectoryCollege[] = seeds.map((c) => {
  const slug = seen.has(c.slug) ? `${c.slug}-${c.id.toLowerCase()}` : c.slug;
  seen.add(slug);
  return { ...c, slug };
});
