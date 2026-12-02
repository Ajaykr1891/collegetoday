# College Data Import — Audit and Preparation (read before any real import)

> Date of audit: 25 Nov 2026. Scope: audit, source availability, CSV format, validation, sample file, preview and error report.
> **Nothing was imported into any database or into the live site.** No paid API or paid service was used. No third-party discovery
> site (UniApply, CollegeDunia) was opened or copied.

## 1. Audit of what exists today

| Area | Finding | Action |
| --- | --- | --- |
| Prisma schema (`prisma/schema.prisma`) | `College` has only: slug, name, city, state, type, website, source, hasAgreement. **Missing:** AISHE code, district, address, pincode, ownership, institution kind, campus, affiliating university, courses, recognition, source URL and date, verification status and date, active flag, import run. No `Source`, `ImportRun` or `UpdateRequest` table. | Schema is **not changed yet** (no database exists). A field list for the future tables is in section 7. |
| Old import script (`scripts/import-colleges.mjs`) | Removes duplicates by `name + city`, so **two campuses of one college in one city are silently dropped**. Turns an unknown `type` into "Other" (a guess). Keeps no source URL, no source date, no verification status. Writes a JSON file, not a database. | Kept (it is the way the 442 UGC state universities were loaded, and it works). **Do not use it for the private directory.** Use the new wizard rules. |
| Directory UI (`/private-colleges`, `/college/[slug]`) | 30 DEMO records, all marked DEMO. Unknown facts show "Not provided". No fees, AISHE codes, accreditation, placements or contacts. Organic list and sponsored block are separate. | No change needed. Demo records are never converted into real records. |
| Admin import wizard | Worked, but required a "city", guessed a missing type as "College", had no per-row source URL, no verification fields, no campus handling and no error-report download. | **Strengthened** (section 4). |
| Duplicate detection (`src/lib/duplicates.ts`) | Treated "same name + same city" as a duplicate even when the addresses differed. | **Made campus-aware** (section 4). |

## 2. Official sources: what was actually found

"Read" means a person or tool opened the page and saw the content. "Not read" means the page could not be opened by the tools used here
(certificate errors, 403, connection refused). Those need a person to open them in a normal browser.

| Source | Read? | What was confirmed | Records | Reuse terms |
| --- | --- | --- | --- | --- |
| **UGC — State Private Universities** (`ugc.gov.in/universitydetails/university`, tab "State Private Universities") | Yes, in a browser | Table columns: Sr.No, **Type (shows "Private")**, University name, Address, Zip, State, Status (e.g. 2(f)), website link, "other details" link. Paged table. | **561 entries** | See UGC Disclaimer below |
| **UGC — Deemed to be Universities** (same page, tab "Deemed") | Yes | Same columns; website link per row. Status values such as "Section-III" or "Section-III & 12B". **The list does not say private or government**, so ownership must stay empty. | **164 entries** | Same |
| UGC — "Private Universities" inspection table (`ugc.gov.in/universitydetails/pu_reports_list`) | Yes | Columns: Sr No, State, University name with address, information-received link. No type column, no "as on" date. | **154 rows, 22 states** | Same |
| UGC — State Universities | Already imported in this project | List "as on 16.11.2022" | 442 (done) | Same |
| **AISHE directory** (`dashboard.aishe.gov.in/hedirectory`) | **No** (certificate error from the tool) | A web search summary reports the directory shows about 1,439 universities and 54,314 colleges. **Not confirmed by us.** Download or export options are unknown. | Unknown | Unknown |
| data.gov.in AISHE datasets ("List of colleges", "Institutions") | **No** (403 from the tool) | A search summary says they have a zip download and were published **in 2015**. Old data: must not be treated as current. | Unknown | Government open-data licence is likely but **not confirmed** |
| **AICTE** (institutions pages, facilities dashboard) | **No** (connection refused / 404 from the tool) | Search results suggest web tables and a dashboard. Whether a list can be exported is unknown. | Unknown | Unknown |
| **NMC** (medical colleges) | Partly (cached copy) | A "College and Course Search" form with an **Export to Excel** link, "Last updated 19 November 2026 for AY 2026-27". Rows were not visible without running a search. | Unknown | "Terms of Use" and "Disclaimer" pages not read |
| **Pharmacy Council of India** | Partly | "Approved Degree institutions u/s 12" is an HTML table: PCI code, state, institution name, approval-up-to session, examining authority. No city or district. Rows were read to about serial 306; the total is unknown. | At least 306 | No reuse text found |
| **Indian Nursing Council** | Partly | A yearly report page for 2025-26 and 2026-27 exists (not opened). Year archives from 2016-17. | Unknown | None found |
| Dental Council, NCTE, Bar Council | **No** (certificate error / empty page) | Nothing confirmed. | Unknown | Unknown |
| State higher-education departments | Not checked | One source per state, each different. | Unknown | Unknown |

**UGC Disclaimer (read in full, 25 Nov 2026).** The information is provided "as is" without guarantee and can change without notice.
It also says: *"Users are not permitted to change, modify or prepare derivative works from the content of this site."* That sentence is a real
restriction. **Do not bulk-copy UGC lists into the public directory until the owner has written permission from UGC
(`contact.ugc@nic.in` is the address on the page) or a lawyer has confirmed it is allowed.** Facts such as a name and a state are not
creative content, but we should not rely on that without advice. Linking to the source and keeping a source label is always safe.

## 3. How many records could be available (honest ranges)

| Group | Confirmed number | Notes |
| --- | --- | --- |
| Private universities (state private, UGC) | **561** | Type shown as Private. |
| Deemed-to-be universities (UGC) | **164** | Ownership **not stated**. Some are private, some government-run. Leave ownership empty. |
| Private colleges affiliated to universities | **Not confirmed** | Only the AISHE directory or each university's own affiliated-college list is likely to hold them. AISHE could not be opened by our tools. |
| Engineering, management, polytechnic (AICTE) | **Not confirmed** | Needs a person to open the AICTE pages and see whether an export exists. |
| Medical, dental, pharmacy, law, nursing, teacher education | **Partly confirmed** (PCI at least 306; NMC has an export) | Each council has its own list and format. |

Do not quote the AISHE figures (1,439 universities, 54,314 colleges) as facts until a person has seen them on the official page.

## 4. What was strengthened in the import system

* **Fields** now match the required list: College Name, Campus, Institution Type, Ownership, AISHE Code, State, City, District, Address, PIN Code, Official
  Website, University Affiliation, Courses (separate with `|`), Recognition / Accreditation (separate with `|`), Data Source URL, Last Verified Date,
  Verification Status, Phone, E-mail. Template: `data/templates/college-directory-import-template.csv`.
* **Rules (each row is checked; unknown stays empty):**
  * Required: name, state, institution type, ownership, **Data Source URL (https)**, and a **city or a district**.
  * Ownership and type are **never guessed**. A missing or unknown value is an error, not a default.
  * Verification Status: Verified, Unverified, Needs review, Outdated. Empty = Unverified.
  * **Verified** needs a Last Verified Date, and that date must be within 12 months and not in the future.
  * Website, AISHE code format, PIN and e-mail that look wrong are left empty with a warning (not stored).
  * Recognition is stored as **claimed**, never verified, until a person verifies it.
  * Unknown course names are kept exactly as written, with a note.
* **Duplicates and campuses:** same AISHE code or the same name in the same city with the same (or unknown) address is a **High** match. Similar name is
  **Medium**. If the address, PIN or campus label differs, or the same name appears in another city of the state, the pair becomes
  **Campus check**: kept **separate**, never merged automatically.
* **Preview and error report:** the wizard shows ready, warning, error, duplicate, repeated and campus-check counts, and **downloads an error report CSV**
  (line, name, result, what to fix, matching record). Only "Ready" rows would be imported; the rest wait for a person.

## 5. Sample CSV

`data/samples/ugc-private-universities-sample.csv`: **8 real records**, copied exactly from the UGC "Private Universities" table (rows 1 to 8, read on
25 Nov 2026). They are marked **Unverified** with no Last Verified Date, because only a person can verify. City is left empty where the
address does not give a clear city (for example Arni University, Manav Bharti University, Bahra University, University of Science & Technology, Meghalaya), and
the district is filled only where the address says "Distt." or "Dist.". No fee, course, website, AISHE code or recognition was added.
This file is a **local sample only**: it is not in the public site and must not be published before the UGC permission question in section 2 is settled.

The wizard's built-in "Use the sample file (DEMO)" is a different file made of fictional "Sample ..." colleges, built to exercise each check.

## 6. What must be verified by a person

* Every record: a person must open the official page, compare, and record who checked it and when. Nothing here is "Verified" yet.
* Ownership of every deemed university (UGC does not say).
* City or district where an address is unclear.
* Recognition and accreditation of any college (council lists, approval letters).
* Fees, placements, admission dates: **do not import** unless the college or a regulator has published them; they need a source and a date.
* Websites: copy from the UGC link or the college's own site, then open it to confirm.

## 7. Future database fields (not created yet)

Institution (id, slug, name, campus, kind, ownership, aisheCode unique-when-present, state, city, district, address, pincode, website, phone, email,
affiliatingUniversityId, active, verificationStatus, lastVerifiedOn, verifiedById); Course; Recognition (body, state, evidence, date); Source (name, url,
accessMethod, terms); ImportRun (sourceId, fileName, sourceDate, rowCounts, startedBy); ImportRow audit (line, outcome, messages); UpdateRequest.
Unique rule: **not** on name + city. A person-confirmed campus label or address keeps same-name colleges separate.

## 8. Proposed next steps (need owner approval)

1. Owner (or staff) asks UGC in writing for permission to reuse the lists, or a lawyer confirms. Until then, no bulk import.
2. Staff open AISHE, AICTE, DCI, NCTE and BCI pages in a normal browser and report whether an export exists and what its terms say.
3. After permission: prepare the 561 UGC state private universities as a CSV (all **Unverified**, ownership Private as the list states), preview it in the wizard, fix errors.
4. Then, still without touching production, review the preview and decide what to publish.
