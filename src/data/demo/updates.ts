// DEMO DATA: made-up headline examples to show the layout of the updates feed.
// They are NOT real announcements. Real updates must link to an official source.
export type UpdateCategory = "Admissions" | "Exams" | "Scholarships";

export interface DemoUpdate {
  id: string;
  category: UpdateCategory;
  title: string;
  summary: string;
}

export const demoUpdates: DemoUpdate[] = [
  { id: "u1", category: "Admissions", title: "Sample: undergraduate counselling notice published", summary: "Shows where a short summary of an admissions notice will appear, followed by a link to the official page." },
  { id: "u2", category: "Admissions", title: "Sample: university opens a new application window", summary: "A placeholder to show how admission-window announcements will look. Dates are never shown on demo items." },
  { id: "u3", category: "Exams", title: "Sample: admit card released for an entrance exam", summary: "Placeholder showing how exam-related notices will be summarised." },
  { id: "u4", category: "Exams", title: "Sample: result announced for a national test", summary: "Placeholder. Real result news will always point to the official result page." },
  { id: "u5", category: "Scholarships", title: "Sample: scholarship application opens", summary: "Placeholder showing a scholarship notice with a link to the provider's official page." },
  { id: "u6", category: "Admissions", title: "Sample: documents checklist updated", summary: "Placeholder for guidance-type updates written by our team." },
];
