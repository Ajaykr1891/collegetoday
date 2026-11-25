# SEO Strategy — College Today

> Planning document. Nothing here guarantees rankings; it describes honest, sustainable practice.

## 1. Goals

1. Be found by students and parents searching for colleges, courses and admission help **across India**.
2. Be the trusted local choice for **Patna / Bihar** students.
3. Convert visits into free counselling enquiries.

## 2. Audience and search intent

| Intent | Example searches | Page type |
| --- | --- | --- |
| Discover colleges | "universities in Bihar", "colleges in Patna" | Colleges directory, state/city pages |
| Choose a course | "MBA after graduation eligibility", "BCA vs B.Sc IT" | Course guides |
| Understand process | "how to apply to college after 12th" | Admission Process, guides |
| Get help | "admission counselling Patna" | Home, Contact, local page |

## 3. Site structure (URLs stay stable)

`/` · `/about` · `/colleges` · `/courses` · `/admission-process` · `/contact`
Planned: `/colleges/[state]`, `/colleges/[slug]` (verified colleges only), `/courses/[slug]`, `/guides/[slug]`, `/privacy-policy`, `/terms`.
Slugs are lowercase-hyphenated. Any URL change needs a 301 redirect.

## 4. On-page rules (every public page)

- Unique `title` (~50-60 chars) and meta description (~140-160 chars) via the Next.js `metadata` API; canonical URL.
- One `h1`; logical `h2`/`h3`; descriptive link text; image `alt` text; internal links to related pages and to the enquiry form.
- Server-rendered main content. Language `en-IN`.
- Open Graph/Twitter card with branded image.

## 5. Technical SEO

- `sitemap.xml` and `robots.txt` (App Router metadata files); only production allows indexing.
- Admin (`/admin`) and student (`/student`) are `noindex` and disallowed.
- Canonical host (www or non-www) with redirect; HTTPS only.
- Core Web Vitals: optimise images (`next/image`, `sizes`, hero priority only), small client JS, font display swap.
- Avoid duplicate/thin pages; paginate directories with clear canonical rules.

## 6. Structured data (only for provable facts)

- `Organization` / `LocalBusiness` with the **real** address and phone numbers from `src/data/site.ts`.
- `FAQPage` only when the FAQs are visible on the same page.
- `BreadcrumbList` for inner pages.
- **Never** `Review`/`AggregateRating`, awards or rankings that are not real.

## 7. Content and honesty rules

- College pages show only **verified** fields with source and "last verified" date. Imported-only entries (UGC list) stay in the directory but
  do not get promotional landing pages until verified.
- Sample/DEMO content is never indexed as real (`noindex` or not published).
- No claims of rankings, accreditation, placements, fees, dates or partnerships without evidence. No "guaranteed admission".
- Sponsored listings are labelled and use `rel="sponsored"` on outbound links.
- Link to official sources (UGC, AICTE, college sites) so students can verify.

## 8. Local SEO (Patna / Bihar)

Consistent name-address-phone across the site and listings; Google Business Profile set up by the owner (a manual step the team will explain
in simple language); location pages ("Admission counselling in Patna") with genuinely useful local content.

## 9. Content plan (to be approved)

Guides after 12th by stream, how to choose a college, documents checklist, entrance exam basics, scholarship pointers, state-wise college lists
(from verified data). Written for beginners, reviewed for accuracy, dated, with sources.

## 10. Measurement

Google Search Console (index coverage, queries), privacy-respecting analytics (no student data), enquiry counts by source page.
Review monthly; fix indexing errors, slow pages and broken links first.

## 11. Things we will not do

Keyword stuffing, doorway pages, purchased links, fake reviews, copying other sites' college descriptions, scraping competitor databases.
