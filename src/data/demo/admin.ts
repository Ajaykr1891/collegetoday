import { demoLeads, type DemoLead } from "./leads";
import type { StatusKey } from "@/lib/status";

// DEMO DATA: every person, college link, amount and date below is invented to
// design the admin screens. Nothing is real, and no commission here has been received.

export const counsellors = [
  { id: "c1", name: "Counsellor A", email: "counsellor.a@example.com", active: true },
  { id: "c2", name: "Counsellor B", email: "counsellor.b@example.com", active: true },
  { id: "c3", name: "Counsellor C", email: "counsellor.c@example.com", active: false },
];

/** Extra fields for a lead detail view, derived from the lead id so they stay stable. */
export function leadDetail(lead: DemoLead) {
  const n = Number(lead.id.slice(2));
  return {
    ...lead,
    email: `student${n}@example.com`,
    phone: `98760 000${String(n).padStart(2, "0")}`,
    consent: n % 4 === 0 ? ["Email"] : ["Phone call", "WhatsApp"],
    consentDate: "2026-11-1" + (n % 9),
    notes: [
      { id: `${lead.id}-n1`, text: "Asked about fees and hostel. Sent the checklist of questions to ask the college.", time: "20 Nov, 11:15 am" },
      { id: `${lead.id}-n2`, text: "First call done. Student prefers evening calls.", time: "18 Nov, 06:40 pm" },
    ],
    timeline: [
      { title: `Enquiry received from ${lead.source}`, time: "18 Nov, 10:02 am", tone: "navy" as const },
      { title: `Assigned to ${lead.counsellor}`, time: "18 Nov, 10:30 am", tone: "orange" as const },
      { title: "First call completed", time: "18 Nov, 06:40 pm", tone: "green" as const },
    ],
  };
}
export const getLead = (id: string) => demoLeads.find((l) => l.id === id);

export interface AdminApplication {
  id: string;
  student: string;
  college: string;
  course: string;
  status: StatusKey;
  counsellor: string;
  updated: string;
}

export const adminApplications: AdminApplication[] = [
  { id: "APP-201", student: "Aarav S.", college: "Himalaya Institute of Technology", course: "B.Tech", status: "IN_REVIEW", counsellor: "Counsellor A", updated: "2026-11-21" },
  { id: "APP-202", student: "Sneha R.", college: "Sunrise University of Management", course: "BBA", status: "DRAFT", counsellor: "Counsellor C", updated: "2026-11-20" },
  { id: "APP-203", student: "Ishita D.", college: "Capital School of Law", course: "BA LLB", status: "SUBMITTED", counsellor: "Counsellor B", updated: "2026-11-22" },
  { id: "APP-204", student: "Aditya P.", college: "Deccan State University", course: "B.Com", status: "OFFER", counsellor: "Counsellor B", updated: "2026-11-19" },
  { id: "APP-205", student: "Rahul B.", college: "Himalaya Institute of Technology", course: "M.Tech", status: "SUBMITTED", counsellor: "Counsellor C", updated: "2026-11-18" },
  { id: "APP-206", student: "Anjali C.", college: "Coastal Arts & Design Institute", course: "B.Des", status: "IN_REVIEW", counsellor: "Counsellor A", updated: "2026-11-17" },
  { id: "APP-207", student: "Rohan M.", college: "Lotus Medical College", course: "MBBS", status: "REJECTED", counsellor: "Counsellor A", updated: "2026-11-16" },
];

export interface Agreement {
  id: string;
  college: string;
  reference: string;
  status: "ACTIVE" | "PENDING" | "INACTIVE";
  start: string;
  end: string;
  commissionType: "Fixed" | "Percentage";
  commissionValue: number;
  /** A signed copy of the written agreement is on file. */
  signedOnFile: boolean;
}

export const agreements: Agreement[] = [
  { id: "AGR-1", college: "Himalaya Institute of Technology", reference: "DEMO-AGR-001", status: "ACTIVE", start: "2026-04-01", end: "2027-03-31", commissionType: "Percentage", commissionValue: 10, signedOnFile: true },
  { id: "AGR-2", college: "Sunrise University of Management", reference: "DEMO-AGR-002", status: "ACTIVE", start: "2026-06-01", end: "2027-05-31", commissionType: "Fixed", commissionValue: 15000, signedOnFile: true },
  { id: "AGR-3", college: "Capital School of Law", reference: "DEMO-AGR-003", status: "PENDING", start: "2026-12-01", end: "2027-11-30", commissionType: "Percentage", commissionValue: 8, signedOnFile: false },
  { id: "AGR-4", college: "Coastal Arts & Design Institute", reference: "DEMO-AGR-004", status: "INACTIVE", start: "2025-04-01", end: "2026-03-31", commissionType: "Fixed", commissionValue: 12000, signedOnFile: true },
];

export interface Commission {
  id: string;
  college: string;
  course: string;
  type: "Fixed" | "Percentage";
  agreed: number;
  admissionRef: string;
  expected: number;
  received: number;
  dueDate: string;
  status: StatusKey;
}

export const commissions: Commission[] = [
  { id: "COM-1", college: "Himalaya Institute of Technology", course: "B.Tech", type: "Percentage", agreed: 10, admissionRef: "ADM-DEMO-001", expected: 22000, received: 22000, dueDate: "2026-11-30", status: "RECEIVED" },
  { id: "COM-2", college: "Sunrise University of Management", course: "BBA", type: "Fixed", agreed: 15000, admissionRef: "ADM-DEMO-002", expected: 15000, received: 7500, dueDate: "2026-12-10", status: "PARTIALLY_RECEIVED" },
  { id: "COM-3", college: "Himalaya Institute of Technology", course: "M.Tech", type: "Percentage", agreed: 10, admissionRef: "ADM-DEMO-003", expected: 26000, received: 0, dueDate: "2026-12-20", status: "INVOICED" },
  { id: "COM-4", college: "Sunrise University of Management", course: "MBA", type: "Fixed", agreed: 15000, admissionRef: "ADM-DEMO-004", expected: 15000, received: 0, dueDate: "2027-01-15", status: "ELIGIBLE" },
  { id: "COM-5", college: "Coastal Arts & Design Institute", course: "B.Des", type: "Fixed", agreed: 12000, admissionRef: "ADM-DEMO-005", expected: 12000, received: 0, dueDate: "2026-10-15", status: "DISPUTED" },
  { id: "COM-6", college: "Capital School of Law", course: "BA LLB", type: "Percentage", agreed: 8, admissionRef: "ADM-DEMO-006", expected: 0, received: 0, dueDate: "2027-02-01", status: "NOT_ELIGIBLE" },
];

export interface PaymentRecord {
  id: string;
  date: string;
  reference: string;
  college: string;
  commissionId: string;
  amount: number;
}

// Payments exist only for rows that show money as received.
export const paymentRecords: PaymentRecord[] = [
  { id: "PAY-1", date: "2026-11-25", reference: "DEMO-PAY-001", college: "Himalaya Institute of Technology", commissionId: "COM-1", amount: 22000 },
  { id: "PAY-2", date: "2026-11-22", reference: "DEMO-PAY-002", college: "Sunrise University of Management", commissionId: "COM-2", amount: 7500 },
];

export const adminNotifications = [
  { id: "a1", title: "Leads waiting for first contact", body: "3 new leads have not been contacted yet (demo).", time: "Today", read: false },
  { id: "a2", title: "Advertisement awaiting approval", body: "One ad is pending approval before it can go live (demo).", time: "Today", read: false },
  { id: "a3", title: "Agreement needs a signed copy", body: "AGR-3 has no signed copy on file (demo).", time: "Yesterday", read: false },
  { id: "a4", title: "Follow-ups due", body: "4 follow-ups are due this week (demo).", time: "23 Nov", read: true },
  { id: "a5", title: "Commission disputed", body: "COM-5 was marked disputed (demo).", time: "20 Nov", read: true },
];

export const permissions = [
  "View leads", "Edit leads and notes", "Assign leads", "Export data", "Manage colleges", "Manage agreements",
  "View commissions", "Record payments", "Manage advertisements", "Approve advertisements", "Manage website content", "Manage roles",
];
export const roles = ["Admin", "Counsellor", "Finance"];
/** Starting matrix. Admin has everything and is locked in the UI. */
export const defaultMatrix: Record<string, string[]> = {
  Admin: permissions,
  Counsellor: ["View leads", "Edit leads and notes", "Assign leads", "Manage colleges"],
  Finance: ["View commissions", "Record payments", "View leads"],
};

export const cmsPages = [
  { id: "p1", title: "Home page hero text", section: "Home", updated: "2026-11-20" },
  { id: "p2", title: "About Us story", section: "About", updated: "2026-11-12" },
  { id: "p3", title: "Counselling page steps", section: "Counselling", updated: "2026-11-12" },
  { id: "p4", title: "Contact details block", section: "Contact", updated: "2026-11-05" },
];

export const reportData = {
  leadsByMonth: [
    { label: "Jul", value: 18 }, { label: "Aug", value: 26 }, { label: "Sep", value: 31 },
    { label: "Oct", value: 24 }, { label: "Nov", value: 39 },
  ],
  funnel: [
    { label: "New", value: 128 }, { label: "Contacted", value: 96 }, { label: "Interested", value: 64 },
    { label: "Counselling", value: 41 }, { label: "Application", value: 22 }, { label: "Admitted", value: 9 },
  ],
  bySource: [
    { label: "Website", value: 62 }, { label: "WhatsApp", value: 31 }, { label: "Phone", value: 22 }, { label: "College page", value: 13 },
  ],
  counsellorPerformance: [
    { name: "Counsellor A", leads: 52, contacted: 44, applications: 11, admissions: 4 },
    { name: "Counsellor B", leads: 47, contacted: 39, applications: 8, admissions: 3 },
    { name: "Counsellor C", leads: 29, contacted: 13, applications: 3, admissions: 2 },
  ],
};
