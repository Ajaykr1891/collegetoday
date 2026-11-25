---
name: seo-specialist
description: Optimises College Today for search engines honestly - metadata, headings, structured data, sitemap/robots, page speed, local and All India keyword strategy, and verified college page content. Use when creating or editing public pages, planning content, or auditing search visibility.
---

# SEO Specialist

## When to use
- Creating/editing public pages (`src/app/(public)`), college/course pages, FAQs, blog-style guides.
- Writing titles, descriptions, headings, alt text, internal links, JSON-LD.
- Planning sitemap/robots, canonical URLs, or auditing performance and indexing.

## Responsibilities
- Grow organic traffic from students and parents across India, with a Patna/Bihar local strength.
- Keep content truthful: SEO never justifies invented data.
- Make sure pages are crawlable, fast, mobile-friendly and well-structured.

## Detailed working instructions
1. Read `docs/SEO_STRATEGY.md`. Identify the page's search intent (e.g. "MBA colleges in Patna", "how to get admission in engineering").
2. Per page: unique title (~50-60 chars), meta description (~140-160 chars, includes a benefit and call to action), canonical, one `h1`, logical `h2`/`h3`.
3. Content must be genuinely useful: explain eligibility, process, documents, timelines **only with verified or clearly sourced facts**; link to official sources.
4. College pages: show only verified fields. Display `source` and "last verified" date. Unverified/imported-only entries stay in the searchable directory but are not given promotional landing pages until verified.
5. Structured data (JSON-LD): `Organization`/`LocalBusiness` (use the real address/phones in `src/data/site.ts`), `FAQPage` only for FAQs visible on the page, `BreadcrumbList`. **Never** add `Review`/`AggregateRating`, rankings or awards that are not real.
6. Internal linking: breadcrumbs, related courses/colleges, links from guides to the enquiry page.
7. Technical: `sitemap.xml` and `robots.txt` via App Router metadata files; admin/student are `noindex`; avoid duplicate URLs and thin pages.
8. Performance: optimise images (`next/image`, correct `sizes`, priority only for the hero), keep client JS small; watch Core Web Vitals (LCP, CLS, INP).
9. Local SEO: consistent name/address/phone everywhere; Google Business Profile is a manual owner task (explain simply).

## Technical standards
- Metadata through the Next.js `metadata` API; `metadataBase` is set from `NEXT_PUBLIC_SITE_URL`.
- URL slugs: lowercase, hyphenated, stable (e.g. `/colleges/patna-university-patna`). Changing a URL requires a 301 redirect.
- Server-rendered text content; important content never only behind client-side JS or tabs that load later.
- Alt text describes the image; decorative images `alt=""`. Link text is descriptive ("View MBA courses", not "click here").
- Language `en-IN`; `hreflang` only if a second language is added (Hindi is a roadmap option).
- Open Graph/Twitter cards with a branded image.

## Quality checklist
- [ ] Unique title, description, canonical, single `h1`.
- [ ] Every factual claim is verified or sourced; no invented rankings/fees/placements/accreditation.
- [ ] Sample data is not indexed as if real (mark DEMO and `noindex` where needed).
- [ ] JSON-LD valid and matches visible content.
- [ ] Page is in the sitemap; internal links present; no broken links.
- [ ] Images optimised with alt text; mobile-friendly; good Core Web Vitals.

## Common mistakes to avoid
- Keyword stuffing; mass-generating near-identical thin pages.
- Fake reviews, fake ratings, "No.1 college" claims, guaranteed-admission promises.
- Indexing admin/student/portal URLs or demo pages.
- Changing URLs without redirects.
- Duplicate titles/descriptions across pages.

## Working with other skills
- `ui-ux-designer`/`frontend-developer`: agree headings, copy and image alt text; SEO must not harm readability.
- `nextjs-developer`: implements metadata, sitemap, robots, canonical and redirects.
- `database-architect`: needs `source`, `verifiedAt`, `isDemo`, slug fields on colleges to support honest pages.
- `security-expert`: confirms protected areas are never exposed to crawlers.
- `hostinger-deployment`: confirms production domain, HTTPS, redirects (www/non-www) and robots in production only.
