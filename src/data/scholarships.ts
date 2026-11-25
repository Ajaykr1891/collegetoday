// General scholarship guidance. No scheme names with amounts or eligibility are
// stated, because they change and must come from the provider. The sample cards
// are DEMO and only show the layout.
export interface ScholarshipType {
  id: string;
  title: string;
  description: string;
  lookAt: string;
}

export const scholarshipTypes: ScholarshipType[] = [
  { id: "merit", title: "Merit-based", description: "Awarded for academic or exam performance.", lookAt: "The institution you apply to, exam authorities and government portals." },
  { id: "need", title: "Need-based", description: "Awarded on the basis of family income or financial need.", lookAt: "Government portals, state schemes and the college's own fee-support office." },
  { id: "category", title: "Category and community", description: "Schemes for specific categories or communities.", lookAt: "Central and state government scholarship portals and the college." },
  { id: "girls", title: "For girls", description: "Support aimed at encouraging girls to continue education.", lookAt: "Government schemes, foundations and some institutions." },
  { id: "sports", title: "Sports and talent", description: "Awarded for achievement in sports, arts or other fields.", lookAt: "Sports bodies, the college sports office and state departments." },
];

export const demoScholarships = [
  { id: "d1", type: "merit", name: "Sample Merit Scholarship (demo)" },
  { id: "d2", type: "need", name: "Sample Need-based Support (demo)" },
  { id: "d3", type: "girls", name: "Sample Scholarship for Girls (demo)" },
  { id: "d4", type: "sports", name: "Sample Sports Scholarship (demo)" },
];

export const scholarshipSafety = [
  "Apply only through the provider's official website or the National Scholarship Portal for government schemes.",
  "Never pay anyone to 'guarantee' or 'release' a scholarship.",
  "Keep copies of every form, receipt and acknowledgement.",
  "Read eligibility, deadlines and documents on the official notice, not on social media.",
];
