// Well-known national entrance exams. Only general, widely known facts are
// stored here (what the exam is for and who runs it). Dates, eligibility,
// pattern, syllabus and fees change every year, so pages send students to the
// official notification instead of repeating them.

export interface Exam {
  slug: string;
  name: string;
  fullName: string;
  level: "UG" | "PG";
  area: string;
  conductedBy: string;
  summary: string;
  usedFor: string[];
  /** Matches slugs in src/data/courses.ts */
  courseSlugs: string[];
}

export const exams: Exam[] = [
  {
    slug: "jee-main",
    name: "JEE Main",
    fullName: "Joint Entrance Examination (Main)",
    level: "UG",
    area: "Engineering",
    conductedBy: "National Testing Agency (NTA)",
    summary: "A national entrance exam used for admission to engineering and architecture programmes at many institutions.",
    usedFor: ["B.E. / B.Tech admissions at participating institutions", "Architecture and planning programmes (through separate papers)", "Eligibility step for a further national-level engineering exam"],
    courseSlugs: ["engineering"],
  },
  {
    slug: "neet-ug",
    name: "NEET (UG)",
    fullName: "National Eligibility cum Entrance Test (Undergraduate)",
    level: "UG",
    area: "Medical",
    conductedBy: "National Testing Agency (NTA)",
    summary: "The national entrance exam for undergraduate medical and allied health courses.",
    usedFor: ["MBBS and BDS admissions", "Several AYUSH and allied health programmes", "Counselling-based seat allotment"],
    courseSlugs: ["medical"],
  },
  {
    slug: "cuet-ug",
    name: "CUET (UG)",
    fullName: "Common University Entrance Test (Undergraduate)",
    level: "UG",
    area: "Multiple streams",
    conductedBy: "National Testing Agency (NTA)",
    summary: "A common entrance test used by many central and participating universities for undergraduate admission.",
    usedFor: ["BA, B.Sc, B.Com and other undergraduate courses at participating universities", "Subject-wise and general test combinations"],
    courseSlugs: ["science", "commerce"],
  },
  {
    slug: "clat",
    name: "CLAT",
    fullName: "Common Law Admission Test",
    level: "UG",
    area: "Law",
    conductedBy: "Consortium of National Law Universities",
    summary: "The common entrance test for law programmes at participating national law universities and other institutions.",
    usedFor: ["Five-year integrated law programmes (UG)", "LL.M. programmes (PG version)"],
    courseSlugs: ["law"],
  },
  {
    slug: "cat",
    name: "CAT",
    fullName: "Common Admission Test",
    level: "PG",
    area: "Management",
    conductedBy: "One of the Indian Institutes of Management, on a rotating basis",
    summary: "A national management entrance test used by the IIMs and many other business schools.",
    usedFor: ["MBA / PGDM admissions at IIMs and participating business schools"],
    courseSlugs: ["management"],
  },
  {
    slug: "gate",
    name: "GATE",
    fullName: "Graduate Aptitude Test in Engineering",
    level: "PG",
    area: "Engineering and science",
    conductedBy: "IISc and IITs, on a rotating basis",
    summary: "A national exam for postgraduate admission in engineering and science, also used for some public-sector recruitment.",
    usedFor: ["M.Tech / M.E. and some doctoral programmes", "Scholarships and assistantships at some institutions"],
    courseSlugs: ["engineering", "science"],
  },
  {
    slug: "neet-pg",
    name: "NEET (PG)",
    fullName: "National Eligibility cum Entrance Test (Postgraduate)",
    level: "PG",
    area: "Medical",
    conductedBy: "National Board of Examinations in Medical Sciences (NBEMS)",
    summary: "The national entrance exam for postgraduate medical courses.",
    usedFor: ["MD / MS and PG diploma seats through counselling"],
    courseSlugs: ["medical"],
  },
];

export const getExam = (slug: string) => exams.find((e) => e.slug === slug);

/** What to check on the official website, for every exam. */
export const examChecklist = [
  "Official notification and the current year's exam dates",
  "Eligibility: qualification, subjects, marks and age rules",
  "Application window, fee and how to apply",
  "Exam pattern, syllabus and marking scheme",
  "Counselling or admission process after the result",
];
