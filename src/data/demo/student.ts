import type { StatusKey } from "@/lib/status";

// DEMO DATA: an invented student and invented records used only to design the
// portal screens. Colleges referenced here are the fictional sample colleges
// from src/data/colleges.ts. Nothing is real, and dates are made up.

export const demoProfile = {
  fullName: "Demo Student",
  email: "demo.student@example.com",
  phone: "9876543210",
  city: "Patna",
  state: "Bihar",
  guardianName: "Demo Parent",
  guardianPhone: "9876500000",
};
export type DemoProfile = typeof demoProfile;

export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  board: string;
  year: string;
  score: string;
}

export const demoEducation: EducationEntry[] = [
  { id: "e1", level: "Class 10", institution: "Demo Public School", board: "State board (demo)", year: "2022", score: "85%" },
  { id: "e2", level: "Class 12 (Science)", institution: "Demo Senior Secondary School", board: "State board (demo)", year: "2024", score: "82%" },
];

/** Slugs of sample colleges (all have detail pages). */
export const demoSavedSlugs = [
  "himalaya-institute-of-technology",
  "sunrise-university-of-management",
  "capital-school-of-law",
];
export const demoPreferredSlugs = ["himalaya-institute-of-technology", "sunrise-university-of-management"];

export interface DemoEnquiry {
  id: string;
  college: string;
  slug: string;
  course: string;
  date: string;
  status: StatusKey;
  counsellor: string;
}

export const demoEnquiries: DemoEnquiry[] = [
  { id: "ENQ-101", college: "Himalaya Institute of Technology", slug: "himalaya-institute-of-technology", course: "B.Tech", date: "2026-11-10", status: "COUNSELLING", counsellor: "Counsellor A" },
  { id: "ENQ-102", college: "Sunrise University of Management", slug: "sunrise-university-of-management", course: "BBA", date: "2026-11-14", status: "CONTACTED", counsellor: "Counsellor A" },
  { id: "ENQ-103", college: "Capital School of Law", slug: "capital-school-of-law", course: "BA LLB", date: "2026-11-18", status: "NEW", counsellor: "Counsellor B" },
  { id: "ENQ-104", college: "Coastal Arts & Design Institute", slug: "coastal-arts-and-design-institute", course: "B.Des", date: "2026-11-02", status: "NOT_INTERESTED", counsellor: "Counsellor A" },
];

export const applicationSteps = ["Profile ready", "Documents", "Form submitted", "Under review", "Decision"] as const;

export interface DemoApplication {
  id: string;
  college: string;
  slug: string;
  course: string;
  status: StatusKey;
  /** Index into applicationSteps that is currently in progress. */
  currentStep: number;
  updated: string;
  nextAction: string;
  events: Array<{ title: string; description?: string; time: string; tone: "navy" | "orange" | "green" | "gray" }>;
  documents: Array<{ name: string; state: "ready" | "missing" }>;
}

export const demoApplications: DemoApplication[] = [
  {
    id: "APP-201",
    college: "Himalaya Institute of Technology",
    slug: "himalaya-institute-of-technology",
    course: "B.Tech",
    status: "IN_REVIEW",
    currentStep: 3,
    updated: "2026-11-21",
    nextAction: "Wait for the college's response. Keep your phone reachable.",
    events: [
      { title: "Application sent to the college (demo)", time: "21 Nov", tone: "green" },
      { title: "Documents checked by counsellor (demo)", description: "All required documents were marked ready.", time: "19 Nov", tone: "navy" },
      { title: "Course and college confirmed with you (demo)", time: "15 Nov", tone: "navy" },
    ],
    documents: [{ name: "Class 10 mark sheet", state: "ready" }, { name: "Class 12 mark sheet", state: "ready" }, { name: "ID proof", state: "ready" }, { name: "Passport photo", state: "ready" }],
  },
  {
    id: "APP-202",
    college: "Sunrise University of Management",
    slug: "sunrise-university-of-management",
    course: "BBA",
    status: "DRAFT",
    currentStep: 1,
    updated: "2026-11-20",
    nextAction: "Add the missing documents to finish your application.",
    events: [
      { title: "Draft application started (demo)", time: "20 Nov", tone: "orange" },
      { title: "Enquiry accepted by counsellor (demo)", time: "14 Nov", tone: "navy" },
    ],
    documents: [{ name: "Class 10 mark sheet", state: "ready" }, { name: "Class 12 mark sheet", state: "missing" }, { name: "ID proof", state: "ready" }, { name: "Passport photo", state: "missing" }],
  },
  {
    id: "APP-203",
    college: "Capital School of Law",
    slug: "capital-school-of-law",
    course: "BA LLB",
    status: "SUBMITTED",
    currentStep: 2,
    updated: "2026-11-22",
    nextAction: "The college has your form. Review will start after the application window closes.",
    events: [
      { title: "Form submitted (demo)", time: "22 Nov", tone: "green" },
      { title: "Entrance exam score added (demo)", time: "18 Nov", tone: "navy" },
    ],
    documents: [{ name: "Class 10 mark sheet", state: "ready" }, { name: "Class 12 mark sheet", state: "ready" }, { name: "ID proof", state: "ready" }, { name: "Entrance exam scorecard", state: "ready" }],
  },
];

export const demoCounselling = {
  counsellor: "Counsellor A",
  mode: "Phone call",
  nextSession: { date: "2026-12-05", time: "4:00 pm" },
  stages: ["Enquiry", "First session", "Shortlist", "Applications", "Decision"],
  currentStage: 2,
  notes: [
    { title: "Shortlist agreed", text: "You and your counsellor agreed to compare three colleges for B.Tech, BBA and law.", time: "18 Nov" },
    { title: "First session", text: "Discussed your Class 12 marks, interests and budget range.", time: "10 Nov" },
  ],
};

export interface DemoNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export const demoNotifications: DemoNotification[] = [
  { id: "n1", title: "Counselling session reminder", body: "Your next session is on 05 Dec at 4:00 pm (demo).", time: "Today", read: false },
  { id: "n2", title: "Documents missing", body: "Add your Class 12 mark sheet and passport photo to finish APP-202 (demo).", time: "Yesterday", read: false },
  { id: "n3", title: "Application update", body: "APP-201 moved to 'In review' (demo).", time: "21 Nov", read: false },
  { id: "n4", title: "Saved college updated", body: "A saved college changed its listing details (demo).", time: "19 Nov", read: true },
  { id: "n5", title: "Welcome to College Today", body: "Complete your profile so counsellors can help you faster (demo).", time: "10 Nov", read: true },
];

export const demoActivity = [
  { title: "Application sent to the college (demo)", description: "Himalaya Institute of Technology · B.Tech", time: "22 Nov, 10:20 am", tone: "green" as const },
  { title: "Draft application started (demo)", description: "Sunrise University of Management · BBA", time: "20 Nov, 04:05 pm", tone: "orange" as const },
  { title: "Enquiry sent (demo)", description: "Capital School of Law · BA LLB", time: "18 Nov, 11:30 am", tone: "navy" as const },
  { title: "Profile updated (demo)", time: "12 Nov, 09:10 am", tone: "gray" as const },
];

export const requiredDocuments = [
  { id: "d1", name: "Class 10 mark sheet", required: true },
  { id: "d2", name: "Class 12 mark sheet", required: true },
  { id: "d3", name: "ID proof (Aadhaar or other government ID)", required: true },
  { id: "d4", name: "Passport-size photograph", required: true },
  { id: "d5", name: "Category or income certificate", required: false },
];
