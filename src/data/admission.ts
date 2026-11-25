// General admission guidance by level. Deliberately generic: rules, dates,
// documents and fees differ by institution and year, so every page tells the
// student to confirm them with the institution or the exam's official notice.

export interface AdmissionGuide {
  slug: "ug" | "pg" | "diploma";
  code: string;
  title: string;
  who: string;
  intro: string;
  steps: Array<{ title: string; text: string }>;
  documents: string[];
  examSlugs: string[];
  tips: string[];
  courseExamples: string[];
}

const commonDocs = ["Passport-size photographs", "Aadhaar or another government ID", "Category or income certificate (if you are applying under a category or fee concession)"];

export const admissionGuides: AdmissionGuide[] = [
  {
    slug: "ug",
    code: "UG",
    title: "UG Admission",
    who: "After Class 12 (10+2)",
    intro: "Undergraduate admission usually starts after Class 12. Some courses use an entrance exam, others use Class 12 marks. Start planning early so you do not miss registration windows.",
    steps: [
      { title: "Choose a direction", text: "Decide the course area that fits your interests and Class 12 stream. Talk to a counsellor if you are unsure." },
      { title: "Shortlist institutions", text: "Make a list of colleges and check that the institution and course are recognised by the right authority." },
      { title: "Check eligibility and exams", text: "Read the eligibility rules and find out whether an entrance exam or merit list is used." },
      { title: "Register and apply", text: "Fill in application forms on the official websites before the deadlines. Keep copies of everything you submit." },
      { title: "Counselling and seat acceptance", text: "Follow the institution's or exam authority's counselling or merit process and accept your seat as instructed." },
      { title: "Pay fees and report", text: "Pay fees only through official channels, keep receipts, and complete document verification." },
    ],
    documents: ["Class 10 and Class 12 mark sheets and certificates", "Entrance exam scorecard (if applicable)", "Transfer or migration certificate", ...commonDocs],
    examSlugs: ["jee-main", "neet-ug", "cuet-ug", "clat"],
    tips: ["Compare at least three options before deciding.", "Ask for the full fee for the whole course, not just year one.", "Never pay a seat 'booking' amount to an unofficial person."],
    courseExamples: ["B.Tech", "BBA", "B.Com", "B.Sc", "BA", "BCA", "MBBS", "LLB"],
  },
  {
    slug: "pg",
    code: "PG",
    title: "PG Admission",
    who: "After a bachelor's degree",
    intro: "Postgraduate admission is for students who have completed or are completing a bachelor's degree. Many courses use a national or university entrance test, along with interviews or merit.",
    steps: [
      { title: "Pick your specialisation", text: "Decide whether you want to deepen your subject, switch fields or move into a professional programme." },
      { title: "Check eligibility", text: "Confirm the qualifying degree, minimum marks and any work-experience requirement for each course." },
      { title: "Prepare for the entrance test", text: "Many PG courses need a national or university test. Check the official notice for the current cycle." },
      { title: "Apply to several institutions", text: "Apply to a mix of options and keep track of dates for forms, tests, interviews and results." },
      { title: "Interviews and counselling", text: "Prepare for group discussions or interviews where used, and follow the official counselling process." },
      { title: "Confirm admission", text: "Pay fees through official channels, keep receipts and complete document verification." },
    ],
    documents: ["Bachelor's degree mark sheets (all semesters or years)", "Degree certificate or provisional certificate", "Entrance exam scorecard (if applicable)", "Work-experience letters (if the course asks for them)", ...commonDocs],
    examSlugs: ["cat", "gate", "neet-pg", "clat"],
    tips: ["Keep your final-year marks ready; many forms ask for them.", "Check whether the course is full-time, part-time or distance and whether that matters for your goal.", "Compare total cost and likely outcomes using official, sourced data."],
    courseExamples: ["MBA", "M.Tech", "M.Sc", "M.Com", "MA", "MCA", "LLM"],
  },
  {
    slug: "diploma",
    code: "Diploma",
    title: "Diploma Admission",
    who: "After Class 10 or Class 12",
    intro: "Diploma programmes are shorter, skill-focused courses. Eligibility and admission routes (merit, state-level tests or institute tests) differ by programme and state.",
    steps: [
      { title: "Choose a trade or field", text: "Pick a diploma area that matches your interests and what you want to do after the course." },
      { title: "Check the admission route", text: "Find out whether admission is by merit, a state-level test or an institute test, and who runs it." },
      { title: "Check recognition", text: "Confirm that the institute and diploma are recognised by the relevant authority." },
      { title: "Apply and attend counselling", text: "Apply through the official portal or institute, and follow the counselling or seat-allotment process." },
      { title: "Plan what comes next", text: "Ask whether you can continue to further study (some institutions offer lateral entry) and what jobs the course leads to." },
    ],
    documents: ["Class 10 (and Class 12, if applicable) mark sheets and certificates", "Transfer or migration certificate", "Domicile certificate (some state admissions ask for it)", ...commonDocs],
    examSlugs: [],
    tips: ["Rules differ a lot between states. Always read the official state notice.", "Visit the institute if you can and ask about labs, workshops and training.", "Ask for real, sourced information on job or study outcomes."],
    courseExamples: ["Polytechnic engineering", "Hotel management", "Fashion design", "Pharmacy", "Animation"],
  },
];

export const getAdmissionGuide = (slug: string) => admissionGuides.find((g) => g.slug === slug);
