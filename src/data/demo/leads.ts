import type { StatusKey } from "@/lib/status";

// DEMO DATA: invented people and numbers used only to design the screens.
// Nothing here is real. Replace with API data after owner approval of the UI.
export interface DemoLead {
  id: string;
  name: string;
  course: string;
  city: string;
  state: string;
  source: "Website form" | "WhatsApp" | "Phone call" | "College page";
  status: StatusKey;
  priority: "High" | "Medium" | "Low";
  /** ISO date */
  followUp: string;
  counsellor: string;
}

export const demoLeads: DemoLead[] = [
  { id: "L-001", name: "Aarav S.", course: "B.Tech", city: "Patna", state: "Bihar", source: "Website form", status: "NEW", priority: "High", followUp: "2026-12-01", counsellor: "Counsellor A" },
  { id: "L-002", name: "Priya K.", course: "MBA", city: "Ranchi", state: "Jharkhand", source: "WhatsApp", status: "CONTACTED", priority: "Medium", followUp: "2026-12-02", counsellor: "Counsellor B" },
  { id: "L-003", name: "Rohan M.", course: "MBBS", city: "Gaya", state: "Bihar", source: "Phone call", status: "COUNSELLING", priority: "High", followUp: "2026-11-30", counsellor: "Counsellor A" },
  { id: "L-004", name: "Sneha R.", course: "BBA", city: "Patna", state: "Bihar", source: "College page", status: "INTERESTED", priority: "Medium", followUp: "2026-12-03", counsellor: "Counsellor C" },
  { id: "L-005", name: "Aditya P.", course: "B.Com", city: "Muzaffarpur", state: "Bihar", source: "Website form", status: "APPLICATION", priority: "High", followUp: "2026-12-04", counsellor: "Counsellor B" },
  { id: "L-006", name: "Neha T.", course: "BCA", city: "Delhi", state: "Delhi", source: "WhatsApp", status: "ADMITTED", priority: "Low", followUp: "2026-12-10", counsellor: "Counsellor A" },
  { id: "L-007", name: "Kunal V.", course: "Diploma", city: "Bhagalpur", state: "Bihar", source: "Website form", status: "NEW", priority: "Low", followUp: "2026-12-05", counsellor: "Counsellor C" },
  { id: "L-008", name: "Ishita D.", course: "LLB", city: "Lucknow", state: "Uttar Pradesh", source: "Phone call", status: "CONTACTED", priority: "Medium", followUp: "2026-12-06", counsellor: "Counsellor B" },
  { id: "L-009", name: "Vikram N.", course: "B.Tech", city: "Kolkata", state: "West Bengal", source: "Website form", status: "LOST", priority: "Low", followUp: "2026-12-12", counsellor: "Counsellor A" },
  { id: "L-010", name: "Pooja G.", course: "B.Sc", city: "Patna", state: "Bihar", source: "College page", status: "NOT_INTERESTED", priority: "Low", followUp: "2026-12-15", counsellor: "Counsellor C" },
  { id: "L-011", name: "Manish Y.", course: "MBA", city: "Patna", state: "Bihar", source: "WhatsApp", status: "INTERESTED", priority: "High", followUp: "2026-12-02", counsellor: "Counsellor B" },
  { id: "L-012", name: "Anjali C.", course: "B.Des", city: "Jaipur", state: "Rajasthan", source: "Website form", status: "COUNSELLING", priority: "Medium", followUp: "2026-12-07", counsellor: "Counsellor A" },
  { id: "L-013", name: "Rahul B.", course: "M.Tech", city: "Hyderabad", state: "Telangana", source: "Phone call", status: "APPLICATION", priority: "Medium", followUp: "2026-12-08", counsellor: "Counsellor C" },
  { id: "L-014", name: "Simran J.", course: "BA", city: "Patna", state: "Bihar", source: "Website form", status: "NEW", priority: "High", followUp: "2026-12-01", counsellor: "Counsellor B" },
];
