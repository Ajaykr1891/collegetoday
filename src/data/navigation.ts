// One source of truth for the site menus (header, mobile menu and footer).

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  /** Group heading link (optional). */
  href?: string;
  children: NavLink[];
}

export type NavEntry = NavLink | NavGroup;
export const isGroup = (e: NavEntry): e is NavGroup => "children" in e;

export const mainNav: NavEntry[] = [
  { label: "Home", href: "/" },
  {
    label: "Colleges",
    children: [
      { label: "Explore Colleges", href: "/colleges", description: "Search all listings" },
      { label: "Universities", href: "/universities" },
      { label: "Government Colleges", href: "/colleges/government" },
      { label: "Private Colleges", href: "/private-colleges", description: "All India private directory" },
      { label: "Private Universities", href: "/private-universities" },
      { label: "By State", href: "/colleges/state" },
      { label: "By City", href: "/colleges/city" },
      { label: "By Course", href: "/colleges/course" },
      { label: "College Finder", href: "/college-finder", description: "Answer 3 questions" },
      { label: "Compare Colleges", href: "/compare" },
    ],
  },
  {
    label: "Courses",
    children: [
      { label: "Courses Directory", href: "/courses" },
      { label: "UG Admission", href: "/admission/ug" },
      { label: "PG Admission", href: "/admission/pg" },
      { label: "Diploma Admission", href: "/admission/diploma" },
      { label: "Admission Process", href: "/admission-process" },
    ],
  },
  {
    label: "Exams",
    children: [
      { label: "Entrance Exams", href: "/exams" },
      { label: "Exam Calendar", href: "/exam-calendar" },
      { label: "Admission Updates", href: "/admission-updates" },
      { label: "Mock Tests", href: "/mock-tests" },
    ],
  },
  {
    label: "Tools",
    children: [
      { label: "Fees Calculator", href: "/tools/fees-calculator" },
      { label: "Eligibility Checker", href: "/tools/eligibility-checker" },
      { label: "Career Assessment", href: "/tools/career-assessment" },
      { label: "College Predictor", href: "/tools/college-predictor" },
      { label: "Scholarships", href: "/scholarships" },
    ],
  },
  {
    label: "More",
    children: [
      { label: "Counselling", href: "/counselling" },
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];
