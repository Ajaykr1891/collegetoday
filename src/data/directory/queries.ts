import { slugify } from "@/lib/slug";
import { directoryColleges } from "./colleges";
import { feeBands } from "./catalog";
import type { DirectoryCollege, DirectoryFilters, DirectorySort, RecognitionState } from "@/types/directory";

export const isPrivate = (c: DirectoryCollege) => c.ownership === "Private" || c.ownership === "Private Deemed";
export const isUniversity = (c: DirectoryCollege) => c.kind === "University" || c.kind === "Deemed University";

/** Only active listings are public. Inactive ones stay in the admin list. */
export const publicColleges = directoryColleges.filter((c) => c.active && isPrivate(c));
export const publicUniversities = publicColleges.filter(isUniversity);

export const getDirectoryCollege = (slug: string) => directoryColleges.find((c) => c.slug === slug);
export const getDirectoryCollegeById = (id: string) => directoryColleges.find((c) => c.id === id);

export interface Place {
  name: string;
  slug: string;
  count: number;
  /** Parent state (cities only). */
  state?: string;
  stateSlug?: string;
}

const countBy = (items: DirectoryCollege[], key: (c: DirectoryCollege) => string, extra?: (c: DirectoryCollege) => Partial<Place>) => {
  const map = new Map<string, Place>();
  for (const c of items) {
    const name = key(c);
    const slug = slugify(name);
    const found = map.get(slug);
    if (found) found.count += 1;
    else map.set(slug, { name, slug, count: 1, ...extra?.(c) });
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
};

export const directoryStates = countBy(publicColleges, (c) => c.state);
export const directoryCities = countBy(publicColleges, (c) => `${c.city}|${c.state}`, (c) => ({ state: c.state, stateSlug: slugify(c.state) })).map(
  (p) => ({ ...p, name: p.name.split("|")[0], slug: slugify(p.name.split("|")[0]) }),
);

export const getDirectoryState = (slug: string) => directoryStates.find((s) => s.slug === slug);
export const getDirectoryCity = (stateSlug: string, citySlug: string) =>
  directoryCities.find((c) => c.stateSlug === stateSlug && c.slug === citySlug);

export const collegesInDirectoryState = (slug: string) => publicColleges.filter((c) => slugify(c.state) === slug);
export const collegesInDirectoryCity = (stateSlug: string, citySlug: string) =>
  publicColleges.filter((c) => slugify(c.state) === stateSlug && slugify(c.city) === citySlug);
export const collegesInCategory = (slug: string) => publicColleges.filter((c) => c.categories.includes(slug as DirectoryCollege["categories"][number]));

export const recognitionState = (c: DirectoryCollege): RecognitionState =>
  c.recognition.some((r) => r.state === "VERIFIED") ? "VERIFIED" : c.recognition.some((r) => r.state === "CLAIMED") ? "CLAIMED" : "NOT_PROVIDED";

/** Lowest listed yearly fee, or null when no course has a verified fee. */
export const lowestFee = (c: DirectoryCollege) => {
  const fees = c.courses.map((x) => x.feePerYear).filter((f): f is number => f !== null);
  return fees.length ? Math.min(...fees) : null;
};

/** The university a college belongs to for filtering: the affiliating university, or itself if it is one. */
export const universityOf = (c: DirectoryCollege) => c.affiliatingUniversity ?? (isUniversity(c) ? c.name : null);

export const emptyFilters: DirectoryFilters = {
  q: "", state: "", city: "", district: "", kind: "", ownership: "", university: "", course: "", level: "",
  stream: "", fee: "", hostel: "", gender: "", recognition: "", exam: "", admission: "",
};

export function filterColleges(items: DirectoryCollege[], f: DirectoryFilters): DirectoryCollege[] {
  const q = f.q.trim().toLowerCase();
  const band = feeBands.find((b) => b.value === f.fee);
  return items.filter((c) => {
    if (q && !`${c.name} ${c.city} ${c.state} ${c.courses.map((x) => x.name).join(" ")}`.toLowerCase().includes(q)) return false;
    if (f.state && c.state !== f.state) return false;
    if (f.city && c.city !== f.city) return false;
    if (f.district && c.district !== f.district) return false;
    if (f.kind && c.kind !== f.kind) return false;
    if (f.ownership && c.ownership !== f.ownership) return false;
    if (f.university && universityOf(c) !== f.university) return false;
    if (f.course && !c.courses.some((x) => x.name === f.course)) return false;
    if (f.level && !c.courses.some((x) => x.level === f.level)) return false;
    if (f.stream && !c.courses.some((x) => x.stream === f.stream)) return false;
    if (band) {
      const fee = lowestFee(c);
      if (band.value === "not-provided" ? fee !== null : !c.courses.some((x) => x.feePerYear !== null && x.feePerYear >= band.min && x.feePerYear <= band.max)) return false;
    }
    if (f.hostel && c.hostel !== f.hostel) return false;
    if (f.gender && c.gender !== f.gender) return false;
    if (f.recognition && recognitionState(c) !== f.recognition) return false;
    if (f.exam && !c.courses.some((x) => x.entranceExam === f.exam)) return false;
    if (f.admission && c.admissionStatus !== f.admission) return false;
    return true;
  });
}

/** Sorting is only ever by these neutral fields. There is no rating, rank or "popularity" sort. */
export function sortColleges(items: DirectoryCollege[], sort: DirectorySort): DirectoryCollege[] {
  const by = (a: DirectoryCollege, b: DirectoryCollege): number => {
    switch (sort) {
      case "city": return a.city.localeCompare(b.city, "en-IN") || a.name.localeCompare(b.name, "en-IN");
      case "course": return (a.courses[0]?.name ?? "~").localeCompare(b.courses[0]?.name ?? "~", "en-IN") || a.name.localeCompare(b.name, "en-IN");
      case "fees": {
        const x = lowestFee(a);
        const y = lowestFee(b);
        if (x === null && y === null) return a.name.localeCompare(b.name, "en-IN");
        if (x === null) return 1; // colleges with no listed fee go last
        if (y === null) return -1;
        return x - y;
      }
      case "updated": return b.updatedOn.localeCompare(a.updatedOn) || a.name.localeCompare(b.name, "en-IN");
      default: return a.name.localeCompare(b.name, "en-IN");
    }
  };
  return [...items].sort(by);
}

export const uniqueSorted = (values: Array<string | null | undefined>) =>
  Array.from(new Set(values.filter((v): v is string => Boolean(v)))).sort((a, b) => a.localeCompare(b, "en-IN"));

/** Fields an editor should fill in. Used by the Missing Information screen. */
export const completenessChecks: Array<{ key: string; label: string; has: (c: DirectoryCollege) => boolean; applies?: (c: DirectoryCollege) => boolean }> = [
  { key: "website", label: "Official website", has: (c) => Boolean(c.website) },
  { key: "phone", label: "Phone", has: (c) => Boolean(c.phone) },
  { key: "email", label: "E-mail", has: (c) => Boolean(c.email) },
  { key: "address", label: "Address", has: (c) => Boolean(c.address) },
  { key: "aishe", label: "AISHE code", has: (c) => Boolean(c.aisheCode) },
  { key: "affiliation", label: "Affiliating university", has: (c) => Boolean(c.affiliatingUniversity), applies: (c) => c.kind === "College" || c.kind === "Polytechnic" },
  { key: "fees", label: "Course fees", has: (c) => c.courses.length > 0 && c.courses.every((x) => x.feePerYear !== null) },
  { key: "recognition", label: "Recognition details", has: (c) => c.recognition.length > 0 },
  { key: "eligibility", label: "Eligibility", has: (c) => Boolean(c.eligibilityNote) },
  { key: "process", label: "Admission process", has: (c) => c.admissionProcess.length > 0 },
  { key: "facilities", label: "Facilities", has: (c) => c.facilities.length > 0 },
  { key: "logo", label: "Logo", has: (c) => Boolean(c.logo) },
  { key: "cover", label: "Cover image", has: (c) => Boolean(c.cover) },
  { key: "source", label: "Data source", has: (c) => Boolean(c.verification.source) },
];

export function missingFields(c: DirectoryCollege) {
  return completenessChecks.filter((k) => (k.applies ? k.applies(c) : true) && !k.has(c));
}

export function completenessPercent(c: DirectoryCollege) {
  const relevant = completenessChecks.filter((k) => (k.applies ? k.applies(c) : true));
  const done = relevant.filter((k) => k.has(c)).length;
  return Math.round((done / relevant.length) * 100);
}

/**
 * A directory page is only offered to search engines when it has enough useful, verified content.
 * While every record is DEMO this is always false, so nothing from the directory is indexed.
 */
export function isIndexable(items: DirectoryCollege[]): boolean {
  const real = items.filter((c) => !c.isDemo);
  return real.length >= 5 && real.filter((c) => c.verification.status === "VERIFIED").length >= 3;
}

/** Date text that renders the same on server and browser (always UTC). */
export const formatDate = (iso: string | null) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "Not provided";
