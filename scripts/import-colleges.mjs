// Usage: npm run import:colleges [path/to/file.csv]
// Reads a CSV of colleges and writes src/data/colleges.imported.json.
//
// Required columns: name, city, state
// Optional columns: type, courses, website, source
//   type    -> Private | Government | Deemed | Central | Other
//   courses -> pipe-separated, e.g. "B.Tech|M.Tech|MBA"
//   source  -> where the row came from, e.g. "AICTE approved list 2025"
//
// Only import data you are allowed to use (official public lists, or lists
// you own / have permission for).

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const input = resolve(process.argv[2] ?? resolve(root, "data/colleges.csv"));
const output = resolve(root, "src/data/colleges.imported.json");

if (!existsSync(input)) {
  console.error(`CSV not found: ${input}`);
  process.exit(1);
}

/** Minimal RFC-4180 style CSV parser (quotes, commas, newlines). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else cell += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((v) => v.trim() !== "")) rows.push(row);
  return rows;
}

const TYPES = new Set(["Private", "Government", "Deemed", "Central", "Other"]);
const slugify = (s) =>
  s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const [header, ...body] = parseCsv(readFileSync(input, "utf8").replace(/^﻿/, ""));
const col = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]));
for (const required of ["name", "city", "state"]) {
  if (!(required in col)) {
    console.error(`Missing required column: ${required}`);
    process.exit(1);
  }
}

const get = (r, k) => (k in col ? (r[col[k]] ?? "").trim() : "");
const seen = new Set();
const out = [];
let skipped = 0;

for (const r of body) {
  const name = get(r, "name");
  const city = get(r, "city");
  const state = get(r, "state");
  if (!name || !city || !state) { skipped++; continue; }

  let slug = slugify(`${name} ${city}`);
  if (seen.has(slug)) { skipped++; continue; } // duplicate
  seen.add(slug);

  const typeRaw = get(r, "type");
  const type = TYPES.has(typeRaw) ? typeRaw : "Other";
  const website = get(r, "website");

  out.push({
    slug,
    name,
    city,
    state,
    type,
    courses: get(r, "courses").split("|").map((c) => c.trim()).filter(Boolean),
    website: /^https?:\/\//i.test(website) ? website : undefined,
    source: get(r, "source") || undefined,
  });
}

out.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(output, JSON.stringify(out, null, 1) + "\n");
console.log(`Imported ${out.length} colleges (${skipped} skipped) -> ${output}`);
