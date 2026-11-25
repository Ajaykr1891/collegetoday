import type { College } from "@/types";
import imported from "./colleges.imported.json";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;

// SAMPLE DATA: fictional institutions used only to demonstrate the layout.
// They carry no real fees, rankings, placements or accreditation. Replace
// with verified listings (or an API) before launch.
const sampleColleges: College[] = [
  {
    slug: "himalaya-institute-of-technology",
    name: "Himalaya Institute of Technology",
    city: "Dehradun",
    state: "Uttarakhand",
    type: "Private",
    image: img("1562774053-701939374585"),
    courses: ["B.Tech", "M.Tech", "BCA"],
    focus: "Engineering and computing programmes",
    sample: true,
  },
  {
    slug: "sunrise-university-of-management",
    name: "Sunrise University of Management",
    city: "Pune",
    state: "Maharashtra",
    type: "Deemed",
    image: img("1498243691581-b145c3f54a5a"),
    courses: ["BBA", "MBA", "PGDM"],
    focus: "Business and management programmes",
    sample: true,
  },
  {
    slug: "lotus-medical-college",
    name: "Lotus Medical College",
    city: "Bengaluru",
    state: "Karnataka",
    type: "Private",
    image: img("1580582932707-520aed937b7b"),
    courses: ["MBBS", "BDS", "B.Sc Nursing"],
    focus: "Medical and allied health programmes",
    sample: true,
  },
  {
    slug: "capital-school-of-law",
    name: "Capital School of Law",
    city: "New Delhi",
    state: "Delhi",
    type: "Private",
    image: img("1541339907198-e08756dedf3f"),
    courses: ["BA LLB", "BBA LLB", "LLM"],
    focus: "Undergraduate and postgraduate law programmes",
    sample: true,
  },
  {
    slug: "coastal-arts-and-design-institute",
    name: "Coastal Arts & Design Institute",
    city: "Goa",
    state: "Goa",
    type: "Private",
    image: img("1607237138185-eedd9c632b0b"),
    courses: ["B.Des", "BFA", "Mass Comm."],
    focus: "Design, fine arts and communication",
    sample: true,
  },
  {
    slug: "deccan-state-university",
    name: "Deccan State University",
    city: "Hyderabad",
    state: "Telangana",
    type: "Government",
    image: img("1523240795612-9a054b0db644"),
    courses: ["B.Sc", "B.Com", "BA", "M.Sc"],
    focus: "Arts, science and commerce programmes",
    sample: true,
  },
];

// Imported rows (see scripts/import-colleges.mjs) replace the sample listings
// once present. Run `npm run import:colleges` after placing data/colleges.csv.
const importedColleges = imported as College[];
export const hasImportedData = importedColleges.length > 0;
export const colleges: College[] = hasImportedData ? importedColleges : sampleColleges;

// Featured: prefer entries that have a photo.
// Imported data: feature Patna-based institutions first (our home city).
export const featuredColleges = hasImportedData
  ? [...colleges.filter((c) => c.city === "Patna"), ...colleges].slice(0, 3)
  : [...colleges.filter((c) => c.image), ...colleges.filter((c) => !c.image)].slice(0, 3);
export const collegeStates = Array.from(new Set(colleges.map((c) => c.state))).sort();
export const collegeCities = Array.from(new Set(colleges.map((c) => c.city))).sort();

// Fictional listings for DEMO screens (kept even when real imported data exists).
export const demoColleges = sampleColleges;
