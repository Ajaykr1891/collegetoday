# UI Page Checklist — College Today

> Living checklist for the UI-first build. Update it at the end of every milestone.
> **Completed** = page exists and works with demo/static data. **Tested** = checked in a running build (route loads, key interactions work).
> **Responsive** = checked at phone width (375px) with no sideways scrolling, plus tablet/desktop where noted.
> ✅ done · ⬜ not yet · 🟡 partly. Last updated: after Milestone 5.

## Milestones

| # | Milestone | Status |
| --- | --- | --- |
| 1 | Design system and shared components | ✅ Built and tested; awaiting owner approval |
| 2 | Complete public website UI (35 pages) | ✅ Built and tested; awaiting owner approval |
| 3 | Student portal UI (16 pages) | ✅ Built and tested; awaiting owner approval |
| 4 | Admin CRM UI (20 pages) **+ Advertisement module (10 admin screens, 4 public placements)** | ✅ Built and tested; awaiting owner approval |
| 5 | Responsive design and interaction audit | ✅ Audited and fixed; awaiting owner approval (details: `AUDIT_MILESTONE_5.md`) |
| 6 | Full UI testing and production build | ✅ Tested; awaiting owner approval of the whole UI (details below) |

## Milestone 1 — shared building blocks

| Item | Completed | Tested | Responsive |
| --- | --- | --- | --- |
| Design tokens (brand + status colours, prose styles) | ✅ | ✅ | ✅ |
| `Alert`, `DemoBadge`, `DemoNotice`, `Badge`, `StatusBadge` | ✅ | ✅ | ✅ |
| `StatCard`, `EmptyState`, `Skeleton`, `Breadcrumbs`, `Timeline`, `Stepper` | ✅ | ✅ | ✅ |
| `Tabs` (arrow-key navigation) | ✅ | ✅ | ✅ |
| `Accordion`, `Modal` (native dialog), `DropdownMenu` | ✅ | ✅ | ✅ |
| `Field` + `Controls` (input, select, textarea, checkbox, search) with validation display | ✅ | ✅ | ✅ |
| `DataTable` (sort, pagination, cards on phones) and `Pagination` | ✅ | ✅ | ✅ |
| `BarChart`, `DonutChart` (SVG, DEMO labelled by pages) | ✅ | 🟡 rendered, not reviewed on every width | 🟡 |
| `PortalShell` (navy sidebar, mobile drawer, top bar, demo notice) for admin and student | ✅ | ✅ | ✅ (drawer verified at 375px) |
| Page templates: `ContentPage`, `ListingPage`, `DetailPage`, `ToolPage` | ✅ | 🟡 compile-checked; used from Milestone 2 | 🟡 |
| Demo data: `src/data/demo/leads.ts` | ✅ | ✅ | — |
| Internal reference page `/design-system` (noindex) | ✅ | ✅ | ✅ |

## Already built before this plan

| Page | Route | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- |
| Homepage (with college search UI and UG/PG/Diploma cards) | `/` | ✅ | ✅ | ✅ (mobile + tablet) |
| About Us | `/about` | ✅ | ✅ | ✅ |
| Contact Us | `/contact` | ✅ | ✅ | ✅ |
| Explore Colleges (search, state/type filters, pagination) | `/colleges` | ✅ | ✅ | ✅ |
| Courses Directory | `/courses` | ✅ | ✅ | ✅ |
| Admission Process (extra page) | `/admission-process` | ✅ | ✅ | ✅ |
| 404 page | any unknown URL | ✅ | ✅ | ✅ |
| Admin placeholder | `/admin` | ✅ | ✅ | ✅ |
| Student placeholder | `/student` | ✅ | ✅ | ✅ |

## Phase 1 — Public website (35 pages)

| # | Page | Proposed route | Template | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | `/` | custom | ✅ | ✅ | ✅ |
| 2 | About Us | `/about` | custom | ✅ | ✅ | ✅ |
| 3 | Contact Us | `/contact` | custom | ✅ | ✅ | ✅ |
| 4 | Counselling | `/counselling` | custom | ✅ | ✅ | ✅ |
| 5 | Explore Colleges | `/colleges` | Listing | ✅ | ✅ | ✅ |
| 6 | Colleges by State | `/colleges/state/[state]` | Listing | ✅ | ✅ | ✅ |
| 7 | Colleges by City | `/colleges/city/[city]` | Listing | ✅ | ✅ | ✅ |
| 8 | Colleges by Course | `/colleges/course/[course]` | Listing | ✅ | ✅ | ✅ |
| 9 | College Details | `/colleges/[slug]` | Detail | ✅ | ✅ | ✅ |
| 10 | Universities | `/universities` | Listing | ✅ | ✅ | ✅ |
| 11 | Private Colleges | `/colleges/private` | Listing | ✅ | ✅ | ✅ |
| 12 | Government Colleges | `/colleges/government` | Listing | ✅ | ✅ | ✅ |
| 13 | Courses Directory | `/courses` | Listing | ✅ | ✅ | ✅ |
| 14 | Course Details | `/courses/[slug]` | Detail | ✅ | ✅ | ✅ |
| 15 | UG Admission | `/admission/ug` | Content | ✅ | ✅ | ✅ |
| 16 | PG Admission | `/admission/pg` | Content | ✅ | ✅ | ✅ |
| 17 | Diploma Admission | `/admission/diploma` | Content | ✅ | ✅ | ✅ |
| 18 | Entrance Exams | `/exams` | Listing | ✅ | ✅ | ✅ |
| 19 | Exam Details | `/exams/[slug]` | Detail | ✅ | ✅ | ✅ |
| 20 | Admission Updates | `/admission-updates` | Listing | ✅ | ✅ | ✅ |
| 21 | Exam Calendar | `/exam-calendar` | Listing | ✅ | ✅ | ✅ |
| 22 | Scholarships | `/scholarships` | Listing | ✅ | ✅ | ✅ |
| 23 | College Comparison | `/compare` | Tool | ✅ | ✅ | ✅ |
| 24 | College Finder | `/college-finder` | Tool | ✅ | ✅ | ✅ |
| 25 | Fees Calculator | `/tools/fees-calculator` | Tool | ✅ | ✅ | ✅ |
| 26 | Eligibility Checker | `/tools/eligibility-checker` | Tool | ✅ | ✅ | ✅ |
| 27 | Career Assessment | `/tools/career-assessment` | Tool | ✅ | ✅ | ✅ |
| 28 | College Predictor UI | `/tools/college-predictor` | Tool | ✅ | ✅ | ✅ |
| 29 | Mock Tests | `/mock-tests` | Listing | ✅ | ✅ | ✅ |
| 30 | Blog Listing | `/blog` | Listing | ✅ | ✅ | ✅ |
| 31 | Blog Details | `/blog/[slug]` | Content | ✅ | ✅ | ✅ |
| 32 | FAQs | `/faqs` | Content | ✅ | ✅ | ✅ |
| 33 | Privacy Policy (DRAFT, needs lawyer review) | `/privacy-policy` | Content (draft) | ✅ | ✅ | ✅ |
| 34 | Terms and Conditions (DRAFT, needs lawyer review) | `/terms` | Content (draft) | ✅ | ✅ | ✅ |
| 35 | Disclaimer (DRAFT, needs lawyer review) | `/disclaimer` | Content (draft) | ✅ | ✅ | ✅ |

How "Tested" and "Responsive" were checked in Milestone 2: every route returned the expected status on the production build; every internal link on sampled pages resolved; all pages measured at 375, 768 and 1280 px with no horizontal overflow and a single `h1`; tools, forms, tabs, modal, calendar, finder and comparison were exercised with scripted interactions. Still open for Milestone 5: a full keyboard-only and screen-reader audit, and a visual review of every page at every width.

Rules for these pages: demo content labelled DEMO; no invented rankings, accreditation, placement figures, fees, official dates or partnerships; no "guaranteed admission".
Pages with dates (exam calendar, admission updates) show **DEMO sample dates only**, clearly labelled, never presented as official.

## Phase 2 — Student portal (16 screens)

| # | Screen | Proposed route | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- | --- |
| 1 | Student Login | `/student/login` | ✅ | ✅ | ✅ |
| 2 | Student Registration | `/student/register` | ✅ | ✅ | ✅ |
| 3 | Forgot Password | `/student/forgot-password` | ✅ | ✅ | ✅ |
| 4 | Student Dashboard | `/student` | ✅ | ✅ | ✅ |
| 5 | My Profile | `/student/profile` | ✅ | ✅ | ✅ |
| 6 | Education Details | `/student/education` | ✅ | ✅ | ✅ |
| 7 | Course Preferences | `/student/preferences` | ✅ | ✅ | ✅ |
| 8 | Preferred Colleges | `/student/preferred-colleges` | ✅ | ✅ | ✅ |
| 9 | Saved Colleges | `/student/saved` | ✅ | ✅ | ✅ |
| 10 | My Enquiries | `/student/enquiries` | ✅ | ✅ | ✅ |
| 11 | My Applications | `/student/applications` | ✅ | ✅ | ✅ |
| 12 | Application Tracking | `/student/applications/[id]` | ✅ | ✅ | ✅ |
| 13 | Counselling Status | `/student/counselling` | ✅ | ✅ | ✅ |
| 14 | Document Upload Interface (UI only: files are chosen on the device, never uploaded) | `/student/documents` | ✅ | ✅ | ✅ |
| 15 | Notifications | `/student/notifications` | ✅ | ✅ | ✅ |
| 16 | Account Settings | `/student/settings` | ✅ | ✅ | ✅ |

How "Tested" and "Responsive" were checked in Milestone 3: all 18 student routes (16 screens plus 3 application-tracking pages) returned the expected status on the production build; every internal link resolved; each page was measured at 375, 768 and 1280 px with no horizontal overflow and a single `h1`; and each screen was exercised with scripted interactions (validation errors, add/remove, reorder, filter, sort, modal, file-type and size checks, tabs, switches, mark-as-read, and state carrying across screens). Still open for Milestone 5: a full keyboard-only and screen-reader audit.
Honesty rules in this portal: no real sign-in, account, email, upload or request exists. Every outcome says so ("Demo only", "Nothing was sent", "Nothing is uploaded"), and demo state resets on refresh.

## Phase 3 — Admin CRM (20 screens)

| # | Screen | Proposed route | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- | --- |
| 1 | Admin Login | `/admin/login` | ✅ | ✅ | ✅ |
| 2 | Dashboard | `/admin` | ✅ | ✅ | ✅ |
| 3 | Leads Management | `/admin/leads` | ✅ | ✅ | ✅ |
| 4 | Lead Details | `/admin/leads/[id]` | ✅ | ✅ | ✅ |
| 5 | Lead Pipeline / Kanban | `/admin/pipeline` | ✅ | ✅ | ✅ |
| 6 | Follow-up Calendar | `/admin/follow-ups` | ✅ | ✅ | ✅ |
| 7 | Counsellor Management | `/admin/counsellors` | ✅ | ✅ | ✅ |
| 8 | College Management | `/admin/colleges` | ✅ | ✅ | ✅ |
| 9 | Add/Edit College | `/admin/colleges/new`, `/admin/colleges/[id]` | ✅ | ✅ | ✅ |
| 10 | Course Management | `/admin/courses` | ✅ | ✅ | ✅ |
| 11 | Applications Management | `/admin/applications` | ✅ | ✅ | ✅ |
| 12 | Partnerships Management | `/admin/partnerships` | ✅ | ✅ | ✅ |
| 13 | Commission Management | `/admin/commissions` | ✅ | ✅ | ✅ |
| 14 | Commission Records | `/admin/commissions/records` | ✅ | ✅ | ✅ |
| 15 | Reports and Analytics | `/admin/reports` | ✅ | ✅ | ✅ |
| 16 | Website CMS | `/admin/cms` | ✅ | ✅ | ✅ |
| 17 | Notifications | `/admin/notifications` | ✅ | ✅ | ✅ |
| 18 | Roles and Permissions UI | `/admin/roles` | ✅ | ✅ | ✅ |
| 19 | General Settings | `/admin/settings` | ✅ | ✅ | ✅ |
| 20 | Profile and Account Settings | `/admin/profile` | ✅ | ✅ | ✅ |

How "Tested" and "Responsive" were checked in Milestone 4: every admin route returned the expected status on the production build and every internal link resolved; each page was measured at 375, 768 and 1280 px (no sideways overflow, one `h1`, every form control labelled, every icon button named); and the key interactions were exercised with scripted tests: lead filters and search, assigning a counsellor, lead status/notes/do-not-contact, Kanban moves by menu and by drag, commission payment recording (rejects over-payment, needs a reference), college and agreement forms, roles, CMS and settings. Still open for Milestone 5: keyboard-only and screen-reader audit.
Honesty rules in the admin console: nothing is saved or sent (every outcome says so), commission shows as received only with a recorded payment and always carries "(Demo)", and a college may be shown as a partner only with an active agreement and a signed copy on file.

## Advertisement module (built in Milestone 4) — see `ADVERTISEMENT_MODULE_PLAN.md`

### Admin screens (sidebar group "Advertisements")

| # | Screen | Proposed route | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- | --- |
| A1 | Advertisement Dashboard | `/admin/advertisements` | ✅ | ✅ | ✅ |
| A2 | All Advertisements | `/admin/advertisements/all` | ✅ | ✅ | ✅ |
| A3 | Create Advertisement | `/admin/advertisements/new` | ✅ | ✅ | ✅ |
| A4 | Edit Advertisement | `/admin/advertisements/[id]/edit` | ✅ | ✅ | ✅ |
| A5 | Advertisement Details | `/admin/advertisements/[id]` | ✅ | ✅ | ✅ |
| A6 | Advertisement Placements | `/admin/advertisements/placements` | ✅ | ✅ | ✅ |
| A7 | Pricing Packages (editable demo prices) | `/admin/advertisements/packages` | ✅ | ✅ | ✅ |
| A8 | Advertiser / College Accounts | `/admin/advertisements/advertisers` | ✅ | ✅ | ✅ |
| A9 | Payment Tracking UI | `/admin/advertisements/payments` | ✅ | ✅ | ✅ |
| A10 | Advertisement Analytics (+ advertiser report view) | `/admin/advertisements/analytics` | ✅ | ✅ | ✅ |

### Public placements and components

| Item | Where | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- |
| P1 Homepage Main Banner | `/` | ✅ | ✅ | ✅ |
| P2 Homepage Featured College Banner | `/` | ✅ | ✅ | ✅ |
| P3 College Listing / Search Results Banner | `/colleges` and filtered listings | ✅ | ✅ | ✅ |
| P4 Course and Admission Pages Banner | course, UG/PG/Diploma, admission, exam pages | ✅ | ✅ | ✅ |
| `SponsoredLabel`, `AdBanner`, `AdCarousel`, `AdSlot`, `PlacementPreview`, `AdForm` | shared components | ✅ | ✅ | ✅ |
| Rule check: Sponsored label on every ad; expired/unapproved ads hidden; paid items never inside organic sort | all placements | ✅ | ✅ | ✅ |

Ad rules verified in Milestone 4 on the production build: every ad shows a visible "Sponsored" label; ads that are expired, paused, scheduled, pending, draft or rejected never appear on any public page; targeted ads appear only where the page context matches (course pages, Bihar state page) and untargeted ads appear everywhere else; paid ads sit in their own labelled block and never inside the organic college lists; the ad form rejects ranking/guarantee wording and bad dates; a payment becomes Confirmed only with an amount, date and reference.
Note: a banner's destination may be a full https:// address or an internal path starting with "/" (the demo uses internal college pages).

## College Directory (Milestone 7 addition) — see `COLLEGE_DIRECTORY_PLAN.md` and `COLLEGE_DATA_IMPORT_AUDIT.md`

All records are fictional DEMO data. Tested on the production build: every route returns the expected status; filters, sort, search, forms, the import wizard (real 8-row sample and the DEMO sample) and the campus-aware duplicate checks were exercised in the browser; layout checked at 320, 375, 768, 1024 and 1280 px with no sideways scroll, one `h1`, labelled controls. Not tested: real screen readers, real phones.

| Page | Route | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- |
| All private colleges (15 filters, 5 sorts) | `/private-colleges` | ✅ | ✅ | ✅ |
| Private colleges by state (index and page) | `/private-colleges/states`, `/private-colleges/[state]` | ✅ | ✅ | ✅ |
| Private colleges by city (index and page) | `/private-colleges/cities`, `/private-colleges/[state]/[city]` | ✅ | ✅ | ✅ |
| Private colleges by course (index and page; engineering, medical, management, law, pharmacy, nursing, polytechnic and more) | `/private-colleges/courses`, `/private-colleges/course/[course]` | ✅ | ✅ | ✅ |
| Private universities | `/private-universities` | ✅ | ✅ | ✅ |
| College or university profile | `/college/[slug]` | ✅ | ✅ | ✅ |
| Admin: All colleges, Private colleges, Private universities | `/admin/directory`, `/private`, `/universities` | ✅ | ✅ | ✅ |
| Admin: Add college, Edit college | `/admin/directory/new`, `/admin/directory/[id]/edit` | ✅ | ✅ | ✅ |
| Admin: College verification | `/admin/directory/verification` | ✅ | ✅ | ✅ |
| Admin: College data import (CSV wizard, error report) | `/admin/directory/import` | ✅ | ✅ | ✅ |
| Admin: Duplicate detection (campus-aware) | `/admin/directory/duplicates` | ✅ | ✅ | ✅ |
| Admin: Missing information | `/admin/directory/missing` | ✅ | ✅ | ✅ |
| Admin: College update requests | `/admin/directory/requests` | ✅ | ✅ | ✅ (fixed a 266 px overflow found in testing) |
| Admin: Bulk upload | `/admin/directory/bulk-upload` | ✅ | ✅ | ✅ |
| Admin: Import history | `/admin/directory/history` | ✅ | ✅ | ✅ |
| Admin: Data source management | `/admin/directory/sources` | ✅ | ✅ | ✅ |

Rules checked: directory pages are `noindex` while only DEMO records exist; an inactive listing has no public page; the Sponsored block sits above and apart from the organic list; no rating or ranking exists; unknown facts show "Not provided".

## Real sign-in (local database only) — see `AUTH_PLAN.md`

| Item | Where | Built | Tested |
| --- | --- | --- | --- |
| Admin and counsellor login, sign out | `/admin/login` | ✅ | ✅ (browser and 71 automatic checks) |
| Student registration, login, sign out | `/student/register`, `/student/login` | ✅ | ✅ |
| Role rules (admin-only pages hidden and blocked for counsellors) | `/admin/*` | ✅ | ✅ |
| Forgot password | `/student/forgot-password` | tells the truth: email reset is not available yet | ✅ |
| Live site | `/admin`, `/student` | closed ("not found") until a database exists there | ✅ (simulated without a database) |

The pages inside the portals still show sample (DEMO) data; only the name, email and phone of the signed-in person are real.

## Smart Guide chat (free, no AI service) — see `CHAT_GUIDE_PLAN.md`

| Item | Where | Completed | Tested | Responsive |
| --- | --- | --- | --- | --- |
| Chat button and window (`ChatWidget`) | every public page | ✅ | ✅ | ✅ |
| Answer engine (`src/lib/chat/engine.ts`) | loads on first open | ✅ | ✅ | ✅ |

Tested in the browser on the dev server: 24 sample questions (English, Hinglish, Hindi) across greetings, admission steps, exams, courses, colleges by state and city, fees, scholarships, guarantees, rankings, documents, contact, a phone-number message (refused), a genuine-college question and an unknown question (honest "not sure"); all 32 links the chat can give return 200; Esc closes the chat and returns focus; at 375 px the window fits, does not overlap the WhatsApp button, causes no sideways scroll and every control is at least 44 px. Not tested: real screen readers, real phones, the production build (see the report).

## Milestone 6 — final UI test (all 89 routes)

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✅ passes |
| `npx next build` (production) | ✅ passes, 863 static pages generated |
| Route smoke test on the production server | ✅ 88 routes return 200; an unknown address returns the custom 404 |
| API: `/api/health` and bad `/api/enquiries` body | ✅ health `ok` (database not configured, as expected); empty enquiry returns 400 `BAD_REQUEST` with the shared error format |
| Sideways overflow at 320 / 375 / 768 / 1024 / 1280 / 1440 px | ✅ none on any page |
| Structure, labels, tap targets, contrast at 375 and 1280 px | ✅ no failures; only the known header-over-photo readings the checker cannot measure |
| Browser console on fresh loads (home, colleges, student, admin) | ✅ no new errors |
| Enquiry form: empty submit | ✅ 6 field errors, no fake success message |
| Dependency audit (`npm audit`) | 🟡 4 "high" notes, all inside the Prisma command-line tool (`prisma` → `@prisma/config` → `effect`), a development tool that is not part of the website. The only fix offered is a major Prisma upgrade (6 → 7), which is not applied without owner approval |

Nothing is deployed, committed or connected to a database.

## Interaction audit (Milestone 5) — done

Navigation · search filters · college comparison selection · tabs · accordions · modals · forms with validation · dropdowns · dashboard filters ·
Kanban keyboard moves · sidebar and mobile drawer · pagination · sorting · carousel (ads) — all on local demo state, with no fake "saved"
or "sent" success messages; demo interactions are labelled DEMO.

Milestone 5 result: all 89 routes (including the 404 page) were scanned at 320, 375, 768, 1024, 1280 and 1440 px for sideways overflow, plus structure, labels, tap targets and contrast at 375 and 1280 px. Real keyboard tests passed for the skip link, menus, dialogs and drawers. Not covered: real screen readers, real phones, performance. Full list: `AUDIT_MILESTONE_5.md`.
