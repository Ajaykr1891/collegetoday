# Development Roadmap — College Today

> Planning document. **Frontend first.** Backend and database begin only after the owner approves the frontend.
> One major task at a time; the owner approves each before the next starts. Dates are intentionally not promised.

## Status legend

Done · In review · Next · Planned · Future

## UI-first milestone plan (current working plan)

The owner approved a UI-first approach: build **all screens with local demo data first**, get them approved, and only then add the backend.
No MySQL, Prisma tables, real login, real uploads, payments, external APIs, WhatsApp/SMS or deployment during these milestones.
Each milestone ends with a summary, checks, and a wait for owner approval. Page-by-page status: `UI_PAGE_CHECKLIST.md`.

| Milestone | Scope | Status |
| --- | --- | --- |
| 1 | Design system and shared components (tokens, alerts, tabs, modal, table, charts, dashboard shell, page templates, `/design-system` reference page) | Approved |
| 2 | Complete public website UI (35 pages, including Privacy/Terms/Disclaimer drafts and a consent checkbox on the enquiry form) | Approved |
| 3 | Student portal UI (16 screens) | Approved |
| 4 | Admin CRM UI (20 screens) **plus the Advertisement module** (10 admin screens and 4 public placements; see `ADVERTISEMENT_MODULE_PLAN.md`) | Approved |
| 5 | Responsive design and interaction audit (`AUDIT_MILESTONE_5.md`) | Approved |
| 6 | Full UI testing and production build; then owner approval of the whole UI before backend phases | Tested; awaiting owner approval of the whole UI |
| 8 | **Database part 1 and real sign-in (local only)**: tables, consent records, enquiries saved with consent, accounts, sessions, roles (`DATABASE_PLAN.md`, `AUTH_PLAN.md`) | Built and tested on a local database; nothing run on the live site; awaiting owner approval to commit and to set up the live database |
| 7 | **All India Private College Directory** (9 public routes, advanced filters, college profile, 13-screen admin "College Directory" module with CSV import preview; see `COLLEGE_DIRECTORY_PLAN.md`) | Built with DEMO data; awaiting owner approval |

The numbered phases below keep their meaning: Phase 3 (remaining frontend) is delivered through milestones 2-6; Phases 4 onward start only after the UI is approved.
Advertising is a **new revenue line** (sponsored placements). It adds an `Advertisements` group to the admin sidebar and four labelled public placements, and
follows the rules in `ADVERTISEMENT_MODULE_PLAN.md` (always labelled, admin-approved, expired ads hidden, never mixed into organic ordering, payment never shown as received unless confirmed).

## Phase 0 — Public website (Done, content sign-off pending)
Home, About, Colleges (search, state filter, pagination), Courses, Admission Process, Contact; design system; college CSV importer;
442 UGC state universities loaded (unverified, source-labelled).
Pending: real photography, real office hours, final copy review, legal pages.

## Phase 1 — Foundation (Done)
Route groups `(public)`, `(admin)`, `(student)`; API skeleton (`/api/health`, `/api/enquiries`); draft Prisma schema; `.env.example`; README; Git initialised.
No database connected; nothing committed or deployed yet.

## Phase 2 — Skill system and documentation (In review)
`CLAUDE.md`, 12 project skills, 8 planning documents. No application code.

## Phase 3 — Remaining frontend (Next, needs approval)
- College detail page layout (verified fields only, DEMO labels)
- College comparison and shortlist UI (mock data)
- Better search and filters
- Privacy Policy, Terms, consent wording (lawyer review recommended)
- Admin and student portal screens with mock data
- 404/error/loading states, accessibility pass, SEO metadata, sitemap/robots files
Exit: owner approves the frontend.

## Phase 4 — Database and enquiries (Planned)
Connect MySQL (owner creates DB; credentials only in `.env`); first migration; store website enquiries with consent record; spam protection;
simple notification to the team.

## Phase 5 — Authentication and admin leads (Planned)
Login, roles, sessions; admin leads list with filters, status changes, assignment and activity log.

## Phase 6 — Student portal (Planned)
Student registration/login, profile, shortlist, application tracking, private document upload with access control.

## Phase 7 — Colleges, agreements and commission (Planned)
College management with verification workflow; agreements; applications; commission lifecycle and payment records; reports (expected vs received).

## Phase 8 — Growth (Planned)
Verified college pages at scale, guides, structured data, analytics, PWA install/offline basics, performance tuning.

## Phase 9 — Hardening and launch (Planned, explicit approval required)
Full QA, security review, backups, staging, Hostinger deployment, post-deploy checks, monitoring.

## Phase 10 — Android app (Future)
Reuse the versioned API; app store release.

## Always-on rules

Verify before publishing college facts; DEMO and Sponsored labels; no guaranteed admission; consent before contact; private documents;
commission "received" only when payment is received; run typecheck and build after significant changes; never deploy without approval.

## Decisions waiting for the owner

1. Approve frontend scope for Phase 3 (which screens first).
2. Which counselling services are paid, and how are they priced?
3. Commission models in the written agreements (flat, percentage, slab).
4. Real office hours and photography.
5. Who verifies college data, and how often?
6. When to start the database phase (needs the Hostinger MySQL details, entered by the owner into `.env`).
