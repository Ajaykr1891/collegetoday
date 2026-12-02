import { indiaStatesAndUts, institutionKinds, ownerships, programmes } from "./catalog";
import { compare } from "@/lib/duplicates";
import { csvCell } from "@/lib/csv";
import { directoryColleges } from "./colleges";
import type { InstitutionKind, Ownership, VerificationStatus } from "@/types/directory";

// Rules for the CSV import preview and the error report. Everything runs in the browser on the chosen file;
// nothing is stored. The rules follow one principle: a value we do not know stays EMPTY (NULL). We never guess.

export type ImportField =
  | "name" | "campus" | "kind" | "ownership" | "aishe" | "state" | "city" | "district" | "address" | "pincode"
  | "website" | "affiliation" | "course" | "recognition" | "sourceUrl" | "lastVerified" | "status" | "phone" | "email";

export interface ImportFieldDef {
  key: ImportField;
  /** Column name used in the template. */
  label: string;
  required: boolean;
  /** One-line help shown in the guide and the column-matching step. */
  help: string;
  /** Header words that suggest this field (lower case, letters and digits only). */
  hints: string[];
}

export const importFields: ImportFieldDef[] = [
  { key: "name", label: "College Name", required: true, help: "Official name exactly as the source writes it.", hints: ["collegename", "name", "institutionname", "universityname", "institute"] },
  { key: "campus", label: "Campus", required: false, help: "Campus or branch label if the institution has more than one. Leave empty if there is only one.", hints: ["campus", "branch", "centre", "center"] },
  { key: "kind", label: "Institution Type", required: true, help: "College, University, Deemed University, Polytechnic or Institute.", hints: ["institutiontype", "collegeoruniversity", "type", "kind"] },
  { key: "ownership", label: "Ownership", required: true, help: "Private, Private Deemed, Government, Government Aided. Never assumed.", hints: ["ownership", "management", "owner"] },
  { key: "aishe", label: "AISHE Code", required: false, help: "Only a code you saw in the official list, such as C-12345 or U-1234.", hints: ["aishecode", "aishe"] },
  { key: "state", label: "State", required: true, help: "State or union territory.", hints: ["state", "stateut"] },
  { key: "city", label: "City", required: false, help: "City or town. A city OR a district is required.", hints: ["city", "town", "location"] },
  { key: "district", label: "District", required: false, help: "District. A city OR a district is required.", hints: ["district"] },
  { key: "address", label: "Address", required: false, help: "Postal address as the source gives it.", hints: ["address", "universitynamewithaddress"] },
  { key: "pincode", label: "PIN Code", required: false, help: "6 digits.", hints: ["pincode", "pin", "postalcode", "zip"] },
  { key: "website", label: "Official Website", required: false, help: "Full https:// address of the institution's own site.", hints: ["officialwebsite", "website", "url", "web", "site"] },
  { key: "affiliation", label: "University Affiliation", required: false, help: "Affiliating university, if the source states it. Ownership is separate.", hints: ["universityaffiliation", "affiliatinguniversity", "affiliation"] },
  { key: "course", label: "Courses", required: false, help: "Courses separated by a | sign, for example B.Tech|MBA.", hints: ["courses", "maincourse", "course", "programme", "program"] },
  { key: "recognition", label: "Recognition / Accreditation", required: false, help: "Approving bodies separated by |, for example AICTE|UGC. Treated as claimed until a person verifies it.", hints: ["recognitionaccreditation", "recognition", "accreditation", "approval"] },
  { key: "sourceUrl", label: "Data Source URL", required: true, help: "The official page or file the row came from (https://).", hints: ["datasourceurl", "sourceurl", "source"] },
  { key: "lastVerified", label: "Last Verified Date", required: false, help: "YYYY-MM-DD. Leave empty if no person has verified the row.", hints: ["lastverifieddate", "lastverified", "verifiedon", "verifieddate"] },
  { key: "status", label: "Verification Status", required: false, help: "Verified, Unverified, Needs review or Outdated. Empty means Unverified.", hints: ["verificationstatus", "verification", "status"] },
  { key: "phone", label: "Phone", required: false, help: "Official phone number, if published.", hints: ["phone", "mobile", "telephone"] },
  { key: "email", label: "E-mail", required: false, help: "Official e-mail address, if published.", hints: ["email", "mail"] },
];

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Suggest a column for each field by its header name. The admin can change every choice. */
export function guessMapping(headers: string[]): Record<ImportField, number> {
  const taken = new Set<number>();
  const out = {} as Record<ImportField, number>;
  for (const f of importFields) {
    let found = -1;
    for (const hint of f.hints) {
      const i = headers.findIndex((h, idx) => !taken.has(idx) && squash(h) === hint);
      if (i >= 0) { found = i; break; }
    }
    out[f.key] = found;
    if (found >= 0) taken.add(found);
  }
  return out;
}

export interface ParsedRow {
  line: number;
  values: Record<ImportField, string>;
}

export function buildRows(csv: string[][], mapping: Record<ImportField, number>): ParsedRow[] {
  return csv.slice(1).map((cells, i) => ({
    line: i + 2,
    values: Object.fromEntries(importFields.map((f) => [f.key, mapping[f.key] >= 0 ? (cells[mapping[f.key]] ?? "").trim() : ""])) as Record<ImportField, string>,
  }));
}

export type RowStatus = "ready" | "warning" | "error" | "duplicate-existing" | "duplicate-file" | "campus-check";

export interface CheckedRow extends ParsedRow {
  status: RowStatus;
  messages: string[];
  matches?: string;
  /** The cleaned values that would be stored: anything unknown is null. */
  clean?: { kind: InstitutionKind; ownership: Ownership; verification: VerificationStatus; courses: string[]; recognition: string[] };
}

export const statusLabels: Record<RowStatus, string> = {
  ready: "Ready",
  warning: "Ready with notes",
  error: "Has errors",
  "duplicate-existing": "Possible duplicate",
  "duplicate-file": "Repeated in file",
  "campus-check": "Campus check",
};

const isHttps = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v);
const canon = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();
const states = new Map(indiaStatesAndUts.map((s) => [canon(s), s]));
const kinds = new Map(institutionKinds.map((k) => [canon(k), k]));
const owners = new Map(ownerships.map((o) => [canon(o), o]));
const statuses = new Map<string, VerificationStatus>([["verified", "VERIFIED"], ["unverified", "UNVERIFIED"], ["needs review", "NEEDS_REVIEW"], ["outdated", "OUTDATED"]]);
const knownCourses = new Set(Object.values(programmes).map((p) => canon(p.name)));

export const normaliseKind = (v: string): InstitutionKind | null => kinds.get(canon(v)) ?? null;
export const normaliseOwnership = (v: string): Ownership | null => owners.get(canon(v)) ?? null;
const split = (v: string) => v.split("|").map((x) => x.trim()).filter(Boolean);
const isoDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(v).getTime());

export function checkRows(rows: ParsedRow[]): CheckedRow[] {
  const seen: Array<{ id: string; name: string; city: string; state: string; line: number; address: string | null; pincode: string | null; campus: string | null; website: string | null; aisheCode: string | null }> = [];
  const today = new Date();
  const yearAgo = new Date();
  yearAgo.setMonth(yearAgo.getMonth() - 12);

  return rows.map((row) => {
    const v = row.values;
    const messages: string[] = [];
    // The helpers below change `status`; the cast stops TypeScript from assuming it is still "ready".
    let status = "ready" as RowStatus;
    const warn = (m: string) => { messages.push(m); if (status === "ready") status = "warning"; };
    const fail = (m: string) => { messages.push(m); status = "error"; };

    if (v.name.length < 3) fail("College name is missing.");
    if (!v.state) fail("State is missing.");
    else if (!states.has(canon(v.state))) fail(`“${v.state}” is not a recognised state or union territory.`);
    if (!v.city && !v.district) fail("Add a city or a district so the college can be placed. Unknown values stay empty, but one of them is needed.");

    const kind = normaliseKind(v.kind);
    if (!v.kind) fail("Institution type is missing. We never guess it.");
    else if (!kind) fail(`Institution type “${v.kind}” is not one of: ${institutionKinds.join(", ")}.`);

    const ownership = normaliseOwnership(v.ownership);
    if (!v.ownership) fail("Ownership is missing. We never assume a college is private.");
    else if (!ownership) fail(`Ownership “${v.ownership}” is not one of: ${ownerships.join(", ")}.`);

    if (!v.sourceUrl) fail("Data Source URL is missing. Every record must say where it came from.");
    else if (!isHttps(v.sourceUrl)) fail("Data Source URL must be a full https:// address.");

    const requested = v.status ? statuses.get(canon(v.status)) : "UNVERIFIED";
    if (v.status && !requested) fail(`Verification status “${v.status}” is not one of: Verified, Unverified, Needs review, Outdated.`);

    let lastVerified: Date | null = null;
    if (v.lastVerified) {
      if (!isoDate(v.lastVerified)) fail("Last Verified Date must look like 2026-11-25.");
      else {
        lastVerified = new Date(v.lastVerified);
        if (lastVerified > today) fail("Last Verified Date cannot be in the future.");
      }
    }
    if (requested === "VERIFIED") {
      if (!lastVerified) fail("A Verified record needs a Last Verified Date.");
      else if (lastVerified < yearAgo) fail("This record was last verified over 12 months ago, so it cannot be marked Verified. Use Outdated or verify again.");
    }
    if (requested !== "VERIFIED" && v.lastVerified) warn("A Last Verified Date was given but the status is not Verified. Check the status.");
    if (!v.status) warn("No verification status given, so the record will be stored as Unverified.");

    if (v.website && !isHttps(v.website)) warn("Official Website should be a full https:// address and will be left empty.");
    if (v.aishe && !/^[CUS]-\d{1,6}$/i.test(v.aishe)) warn("AISHE Code format looks wrong and will be left empty.");
    if (v.pincode && !/^\d{6}$/.test(v.pincode)) warn("PIN Code should have 6 digits and will be left empty.");
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) warn("E-mail looks wrong and will be left empty.");

    const courses = split(v.course);
    const unknownCourses = courses.filter((c) => !knownCourses.has(canon(c)));
    if (unknownCourses.length) warn(`Course names not in our list are kept exactly as written: ${unknownCourses.join(", ")}.`);
    const recognition = split(v.recognition);
    if (recognition.length && requested !== "VERIFIED") warn("Recognition is stored as claimed, not verified.");

    let matches: string | undefined;
    if (status !== "error") {
      const candidate = {
        id: `line-${row.line}`, name: v.name, city: v.city, state: states.get(canon(v.state)) ?? v.state,
        website: isHttps(v.website) ? v.website : null,
        aisheCode: /^[CUS]-\d{1,6}$/i.test(v.aishe) ? v.aishe : null,
        address: v.address || null, pincode: /^\d{6}$/.test(v.pincode) ? v.pincode : null, campus: v.campus || null,
      };
      const existing = directoryColleges.map((c) => ({ c, hit: compare(candidate, c) })).find((m) => m.hit);
      const inFile = seen.map((s) => ({ s, hit: compare(candidate, s) })).find((m) => m.hit);
      const found = existing ?? inFile;
      if (found?.hit) {
        const label = existing ? `${existing.c.name} (${existing.c.id})` : `line ${inFile?.s.line}`;
        matches = label;
        messages.push(`${found.hit.reason}: ${label}.`);
        if (found.hit.level === "Campus check") status = "campus-check";
        else status = existing ? "duplicate-existing" : "duplicate-file";
      }
      // A repeated or duplicate row is not remembered, so the next row is compared with the first real one.
      if (status !== "duplicate-existing" && status !== "duplicate-file") seen.push({ ...candidate, line: row.line });
    }
    return {
      ...row, status, messages, matches,
      clean: kind && ownership && requested ? { kind, ownership, verification: requested, courses, recognition } : undefined,
    };
  });
}

/** CSV text for the error report: one line per row that needs attention. */
export function errorReportCsv(rows: CheckedRow[]): string {
  const header = ["Line", "College Name", "State", "City", "Result", "What to fix", "Matches"];
  const body = rows
    .filter((r) => r.status !== "ready")
    .map((r) => [String(r.line), r.values.name, r.values.state, r.values.city, statusLabels[r.status], r.messages.join(" | "), r.matches ?? ""]);
  return [header, ...body].map((line) => line.map(csvCell).join(",")).join("\n") + "\n";
}

/** Template the admin can download and fill in. */
export const templateHeaders = importFields.map((f) => f.label);
