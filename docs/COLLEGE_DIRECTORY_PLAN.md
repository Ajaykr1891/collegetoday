# All India Private College Directory — Plan

> Status: **UI built with DEMO data only** (after Milestone 6). No database, no API, no scraping, no real import, no payment, no deployment.
> Rules that win over this file: `CLAUDE.md` section 13 (business-integrity rules).

## 1. What it is

A free, honest directory of private higher-education institutions in every Indian state and union territory. Listing is **free**. Paid
advertising exists, but it is always separate and labelled, and it never changes the order of the organic list.

Covered: private colleges, private universities, private deemed-to-be universities, and the sub-types engineering, management, medical,
dental, pharmacy, law, nursing, paramedical, arts-science-commerce, polytechnic, hotel management, agriculture, teacher education and
"other recognised private institutions". Private colleges **affiliated with a government or public university** are supported: the
`affiliatingUniversity` field is stored separately, and **ownership is its own field** (never inferred from the university's name).

## 2. Public routes

| Page | Route | Notes |
| --- | --- | --- |
| All private colleges | `/private-colleges` | Filters, sort, load more |
| By state (index) | `/private-colleges/states` | States with at least one listing |
| By city (index) | `/private-colleges/cities` | Cities with at least one listing |
| By course (index) | `/private-colleges/courses` | Fields with at least one listing |
| One state | `/private-colleges/[state]` | Only states that have listings are generated |
| One city | `/private-colleges/[state]/[city]` | Only cities that have listings |
| One course field | `/private-colleges/course/[course]` | Engineering, medical, management, law, pharmacy, nursing, polytechnic and the other fields (items 6-12 of the brief) |
| Private universities | `/private-universities` | Universities and deemed universities |
| College or university profile | `/college/[slug]` | One template for both. Universities also show an "Affiliated private colleges" block |

The older `/colleges/private` and `/colleges/[slug]` pages still work and now link to the new directory.

## 3. Data model (`src/types/directory.ts`)

`DirectoryCollege`: id, slug, name, kind (College, University, Deemed University, Polytechnic, Institute), ownership, categories, state, city,
district, address, pincode, phone, email, website, **aisheCode**, **affiliatingUniversity**, courses (name, level, stream, standard length,
entrance exam, **feePerYear in whole rupees**), eligibilityNote, admissionProcess, facilities, hostel, gender, recognition (body, state,
evidence), admissionStatus, placementNote, logo, cover, gallery, active, isDemo, verification (status, source {name, url, date}, verifiedOn,
verifiedBy), updatedOn.

Every fact that is not known is `null` and shows as **"Not provided"**. The UI never fills a gap with a guess.

## 4. Filters and sorting

Filters: state, city, district, college type, ownership, university, course, degree level, stream, fee range, hostel, gender,
recognition status, entrance exam, admission status. State clears city and district so filters never contradict each other.
Sort: college name, city, course, fees (low to high; colleges with no fee go last), recently updated.
**There is no rating, rank, score, star or "popular" sort anywhere.**

## 5. Verification rules

* Status: Verified, Unverified, Needs review, Outdated. Shown on every card and profile.
* **Verified** needs: source name, source page address (https), source date, who verified, when. The source must be **under 12 months old**.
* A recognition is "Verified" only with its source. A fee needs a recorded source for the figures.
* Imported records always start **Unverified and unpublished**. A person reviews them.
* Outdated datasets are flagged Outdated and never presented as current.

## 6. Data sources (future imports)

AISHE institution directory, UGC lists, AICTE information, professional councils (medical, dental, pharmacy, law, nursing, teacher education),
university affiliated-college lists, state higher-education departments, college official websites. **No source is assumed to have a public
API.** Until the owner confirms an official feed or written permission, each source is used by **manual CSV import** or by hand. **No
scraping** against any site's terms. Admin screen: *Data Source Management*. Each record keeps source name, address, date and verification status.

**Read `COLLEGE_DATA_IMPORT_AUDIT.md` first.** It records what each source really offers (and what could not be opened), UGC's no-derivative-works
disclaimer, the CSV format, the validation and campus rules, and the sample file. No bulk import before the owner approves it.

Already imported (real): the UGC state universities list as on 16.11.2022 (442 records, unverified). It is not part of this private directory.

## 7. Free listing vs paid promotion

| Free (organic) | Paid (always labelled "Sponsored" / "Advertisement") |
| --- | --- |
| Profile, course information, location, official contact, enquiry option, search visibility from filters | Sponsored listing, homepage banner, course-page advertisement, listing banner, featured placement |

On every directory page the sponsored block sits **above and apart from** the organic list (existing `AdSlot`, placement P3, targeted by
state, city or course). The organic list is ordered only by the visitor's chosen sort.

## 8. SEO and indexing

Unique title, description and canonical on every directory page (`directoryMetadata`). **Pages are `noindex` until they hold enough real,
verified records** (`isIndexable`: at least 5 real records and 3 verified). While the directory holds only DEMO records, nothing is indexed.
Pages are generated only for states, cities and fields that actually have listings, so there are no thin or empty pages. No structured data
yet (only for facts we can prove).

## 9. Demo data rules

30 fictional records, every name starts with **"Sample"**, flagged DEMO. By rule they have **no** fees, AISHE codes, accreditation,
placement figures, rankings, admission dates, phone numbers or e-mail addresses. Some "Verified (Demo)" badges exist only to preview the
badge. Sample affiliating universities are fictional and labelled "(Demo)". Because no record has a fee, the fee filter and fee sort show the
honest result (nothing) until verified fees exist.

## 10. Admin module "College Directory" (13 screens)

All colleges, Private colleges, Private universities, Add college, Edit college, College verification, College data import (CSV wizard:
source, column mapping, row checks, duplicate checks, confirm), Duplicate detection, Missing information, College update requests, Bulk
upload (three CSV types, template download, column check), Import history, Data source management. Activate/deactivate, mark private,
mark university or college, source and verification date are all on the records. In this UI phase nothing is saved.

## 11. Open decisions for the owner

1. Do you want sample fee figures (clearly marked) on a few demo colleges so the fee filter can be previewed? Default: no.
2. Which order should the first real data be loaded in (state by state, or by course field)?
3. Who will verify records, and how often should a verified record be re-checked? (Rule so far: source under 12 months.)
4. Is there a written data-sharing agreement with any data provider? Until then everything is manual CSV.

## 12. For the backend phase (not started)

Prisma models for institution, course, recognition, source, import run, update request; unique constraints on AISHE code; full-text search
or an index per filter; row-level audit for verification; a rate-limited public enquiry route; admin routes behind server-side role checks.
