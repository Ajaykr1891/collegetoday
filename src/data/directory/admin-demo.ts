// DEMO data for the admin College Directory screens. Nothing here is stored or sent anywhere.

export interface UpdateRequest {
  id: string;
  collegeId: string;
  requestedBy: string;
  field: string;
  summary: string;
  receivedOn: string;
  hasEvidence: boolean;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export const updateRequests: UpdateRequest[] = [
  { id: "REQ-1", collegeId: "DIR-D02", requestedBy: "College office (DEMO)", field: "Website", summary: "Add the college's official website address.", receivedOn: "2026-11-19", hasEvidence: true, status: "PENDING" },
  { id: "REQ-2", collegeId: "DIR-D09", requestedBy: "College office (DEMO)", field: "Courses", summary: "Add one new postgraduate programme to the course list.", receivedOn: "2026-11-17", hasEvidence: false, status: "PENDING" },
  { id: "REQ-3", collegeId: "DIR-D05", requestedBy: "College office (DEMO)", field: "Hostel", summary: "Change hostel from None to Girls.", receivedOn: "2026-11-12", hasEvidence: true, status: "PENDING" },
  { id: "REQ-4", collegeId: "DIR-D17", requestedBy: "Student report (DEMO)", field: "Contact", summary: "Phone number on the profile is reported as wrong.", receivedOn: "2026-11-08", hasEvidence: false, status: "PENDING" },
  { id: "REQ-5", collegeId: "DIR-D03", requestedBy: "College office (DEMO)", field: "Address", summary: "Add the full postal address and PIN code.", receivedOn: "2026-10-30", hasEvidence: true, status: "APPROVED" },
];

export type SourceStatus = "NOT_CONNECTED" | "IMPORTED";

export interface DataSource {
  id: string;
  name: string;
  group: string;
  access: string;
  terms: string;
  status: SourceStatus;
  recordsImported: number;
  note: string;
}

// Access methods are written conservatively: a source is "manual CSV only" until the owner confirms
// that an official API or data-sharing permission exists. Never copy a site automatically.
export const dataSources: DataSource[] = [
  { id: "SRC-1", name: "AISHE institution directory (Ministry of Education)", group: "Government directory", access: "Manual CSV import. A public data feed has not been confirmed.", terms: "Read the portal's terms of use before each import and keep the download date.", status: "NOT_CONNECTED", recordsImported: 0, note: "Primary source for institution type, state, district and the AISHE code." },
  { id: "SRC-2", name: "UGC official university lists", group: "Government directory", access: "Manual CSV import from the published list.", terms: "Use only what UGC publishes. Keep the list date.", status: "IMPORTED", recordsImported: 442, note: "State universities list as on 16.11.2022 was imported earlier in this project. Those records are unverified." },
  { id: "SRC-3", name: "AICTE approved institution information", group: "Government directory", access: "Manual CSV import. A public data feed has not been confirmed.", terms: "Check terms of use. Approval status can change every year, so record the academic year.", status: "NOT_CONNECTED", recordsImported: 0, note: "Engineering, management, pharmacy and polytechnic approval status." },
  { id: "SRC-4", name: "Medical Council (NMC) records", group: "Professional council", access: "Manual entry or CSV from the council's published lists.", terms: "Use only published lists. Never guess recognition.", status: "NOT_CONNECTED", recordsImported: 0, note: "Medical colleges." },
  { id: "SRC-5", name: "Dental Council of India records", group: "Professional council", access: "Manual entry or CSV from the council's published lists.", terms: "Use only published lists.", status: "NOT_CONNECTED", recordsImported: 0, note: "Dental colleges." },
  { id: "SRC-6", name: "Pharmacy Council of India records", group: "Professional council", access: "Manual entry or CSV from the council's published lists.", terms: "Use only published lists.", status: "NOT_CONNECTED", recordsImported: 0, note: "Pharmacy colleges." },
  { id: "SRC-7", name: "Bar Council of India records", group: "Professional council", access: "Manual entry or CSV from the council's published lists.", terms: "Use only published lists.", status: "NOT_CONNECTED", recordsImported: 0, note: "Law colleges." },
  { id: "SRC-8", name: "Indian Nursing Council records", group: "Professional council", access: "Manual entry or CSV from the council's published lists.", terms: "Use only published lists.", status: "NOT_CONNECTED", recordsImported: 0, note: "Nursing colleges." },
  { id: "SRC-9", name: "NCTE records", group: "Professional council", access: "Manual entry or CSV from the council's published lists.", terms: "Use only published lists.", status: "NOT_CONNECTED", recordsImported: 0, note: "Teacher education colleges." },
  { id: "SRC-10", name: "University affiliated-college lists", group: "University directory", access: "Manual CSV import from each university's own published list.", terms: "One source per university. Record the list date.", status: "NOT_CONNECTED", recordsImported: 0, note: "Shows which private colleges are affiliated with which university." },
  { id: "SRC-11", name: "State higher education department directories", group: "State directory", access: "Manual CSV import, one source per state.", terms: "Check each department's terms.", status: "NOT_CONNECTED", recordsImported: 0, note: "State-level lists of colleges and universities." },
  { id: "SRC-12", name: "College official websites", group: "College website", access: "A person copies facts by hand and records the page address. No automated copying.", terms: "Do not scrape. Respect each site's terms and robots rules.", status: "NOT_CONNECTED", recordsImported: 0, note: "Used to verify contact details, courses and fee notices." },
  { id: "SRC-13", name: "Authorised data partner (future)", group: "Authorised integration", access: "Only under a written data-sharing agreement.", terms: "Agreement must be on file before any import.", status: "NOT_CONNECTED", recordsImported: 0, note: "Not available yet." },
];

export interface ImportRun {
  id: string;
  source: string;
  file: string;
  sourceDate: string | null;
  records: number;
  method: string;
  status: "Completed";
  note: string;
}

// The only real import so far. Demo imports made in the wizard are never added here.
export const importHistory: ImportRun[] = [
  { id: "IMP-001", source: "UGC state universities list", file: "data/colleges.csv", sourceDate: "2022-11-16", records: 442, method: "Command-line import script", status: "Completed", note: "All 442 records are unverified. They are shown on the public site with a source label, not as verified." },
];
