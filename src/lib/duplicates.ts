// Finds colleges that may be the same institution entered twice. It only suggests: a person decides.
//
// Important: one college often runs several campuses, and a group can run colleges with similar names.
// Two records with the same name are therefore NOT merged automatically. If their addresses or campus
// names differ, or they sit in different cities, they are reported as "Campus check" and kept separate.

export interface Dupable {
  id: string;
  name: string;
  city: string;
  state: string;
  website?: string | null;
  aisheCode?: string | null;
  address?: string | null;
  pincode?: string | null;
  /** Campus or branch label, for example "Main campus" or "Dwarka campus". */
  campus?: string | null;
}

export type DuplicateLevel = "High" | "Medium" | "Campus check";

export interface DuplicatePair {
  a: string;
  b: string;
  level: DuplicateLevel;
  reason: string;
}

const FILLER = new Set(["of", "the", "and", "for", "in", "at"]);

/** "St. Xavier's College" and "St Xaviers College" should compare equal. */
export const nameTokens = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’`.]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((t) => t && !FILLER.has(t));

const norm = (s: string) => s.trim().toLowerCase();
const text = (s?: string | null) => (s ? s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "");
const domain = (url?: string | null) => (url ? url.toLowerCase().replace(/^https?:\/\/(www\.)?/, "").split("/")[0] : null);

const jaccard = (x: string[], y: string[]) => {
  const a = new Set(x);
  const b = new Set(y);
  const common = [...a].filter((t) => b.has(t)).length;
  return common / (a.size + b.size - common || 1);
};

/** True when we have location detail for both records and it clearly differs (so they may be two campuses). */
function differentSite(x: Dupable, y: Dupable): boolean {
  if (x.campus && y.campus && text(x.campus) !== text(y.campus)) return true;
  if (x.pincode && y.pincode && x.pincode.trim() !== y.pincode.trim()) return true;
  if (x.address && y.address && text(x.address) !== text(y.address)) return true;
  return false;
}

export function compare(x: Dupable, y: Dupable): Omit<DuplicatePair, "a" | "b"> | null {
  // Word order does not matter: "Noida Institute of Engineering" equals "Engineering Institute Noida".
  const key = (n: string) => [...nameTokens(n)].sort().join(" ");
  const sameName = key(x.name) === key(y.name);
  const sameCity = norm(x.state) === norm(y.state) && norm(x.city) === norm(y.city);
  const campusDiffers = differentSite(x, y);

  if (x.aisheCode && y.aisheCode && norm(x.aisheCode) === norm(y.aisheCode)) {
    return x.campus && y.campus && campusDiffers
      ? { level: "Campus check", reason: "Same AISHE code but different campus names. Check before merging." }
      : { level: "High", reason: "Same AISHE code" };
  }

  const dx = domain(x.website);
  if (dx && dx === domain(y.website)) {
    return sameName && sameCity && !campusDiffers
      ? { level: "High", reason: "Same website and same name in the same city" }
      : { level: "Campus check", reason: "Same website but different name, city or address. Possibly campuses of one group." };
  }

  if (norm(x.state) !== norm(y.state)) return null;

  if (sameName) {
    if (sameCity) {
      return campusDiffers
        ? { level: "Campus check", reason: "Same name in the same city but a different address or campus. Possibly two campuses." }
        : { level: "High", reason: "Same name in the same city" };
    }
    return { level: "Campus check", reason: "Same name in another city of the same state. Likely a separate campus. Do not merge." };
  }

  if (sameCity && jaccard(nameTokens(x.name), nameTokens(y.name)) >= 0.75) {
    return campusDiffers
      ? { level: "Campus check", reason: "Very similar name in the same city but a different address or campus." }
      : { level: "Medium", reason: "Very similar name in the same city" };
  }
  return null;
}

export function findDuplicates(records: Dupable[]): DuplicatePair[] {
  const out: DuplicatePair[] = [];
  for (let i = 0; i < records.length; i++) {
    for (let j = i + 1; j < records.length; j++) {
      const hit = compare(records[i], records[j]);
      if (hit) out.push({ a: records[i].id, b: records[j].id, ...hit });
    }
  }
  return out;
}
