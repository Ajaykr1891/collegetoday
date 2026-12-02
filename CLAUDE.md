# CLAUDE.md — College Today

Permanent instructions for Claude Code. Read this first in every session. Detailed plans live in
`docs/`; role-specific playbooks live in `.claude/skills/`. If a skill or doc ever disagrees with this
file, **this file wins** and the disagreement must be reported to the owner.

---

## 1. Project overview

**College Today** (`collegetoday.in`) is an All India college discovery, admission counselling and
student lead management platform. Tagline: **"Your Dream College, Our Guidance!"**

Today (current state):
- The UI-first build is in progress. Milestones 1-4 are built with demo data: design system, the full public website (35 pages), the student portal (16 screens), the admin CRM (20 screens) and the Advertisement module. Status: `docs/UI_PAGE_CHECKLIST.md`.
- Route groups: `(public)`, `(admin)/admin` and `(student)/student` (each with its own `(portal)` and `(auth)` frame).
- The **All India Private College Directory** (public routes under `/private-colleges`, `/private-universities`, `/college/[slug]`, and the admin "College Directory" module) is built UI-only with fictional DEMO records. Plan and rules: `docs/COLLEGE_DIRECTORY_PLAN.md`. Directory pages stay `noindex` until real, verified records exist.
- A **free Smart Guide chat** (keyword-based, not an AI service, no key, nothing sent anywhere) sits on every public page. Rules and how to extend it: `docs/CHAT_GUIDE_PLAN.md`. Any paid AI upgrade needs the owner's approval first.
- A backend skeleton exists (`/api/health`, `/api/enquiries`) and a starter Prisma schema
  (`User`, `Enquiry`, `College`). **No database is connected, no tables are created, nothing is deployed.**
- 442 universities are imported from the UGC "State Universities" list (as on 16.11.2022).

## 2. Business model

1. **Student admission counselling** (free first session, then paid services as decided by the owner).
2. **College admission commissions**, earned **only** under **written agreements** with colleges.
3. College discovery and comparison (drives traffic and enquiries).
4. Student enquiry generation and lead management.
5. Future: student portal and mobile app (PWA first, Android later).

Commission is money owed under a contract. Track it against the actual agreement; never mark it
received until the payment is actually received (see section 13 and `docs/DATABASE_PLAN.md`).

## 3. Target audience

- **Students** (mostly 16–24) searching for colleges and courses across India, often on **mobile**, often on
  slow networks. Many are first-generation college applicants.
- **Parents**, who decide together with students and need clear, jargon-free, trustworthy information.
- **Staff** (counsellors, admins) who manage leads, students, colleges and commissions.
- **The owner**, a beginner with no programming knowledge (see section 17).

## 4. Technology stack

| Area | Choice |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript (strict) |
| Styling | Tailwind CSS v4 (tokens in `src/app/globals.css` under `@theme`) |
| Icons | `lucide-react` |
| Database | MySQL with Prisma ORM (Prisma 6, pinned deliberately) |
| Source control | Git, GitHub |
| Mobile | PWA first (manifest exists); Android app later via the same API |
| Hosting target | Hostinger Cloud Startup |

Architecture: a **scalable modular monolith** — one Next.js app, clean internal modules. No microservices.

## 5. Design system

Premium, trustworthy international education-consultancy look. Full detail: `docs/DESIGN_SYSTEM.md`.

| Role | Hex | Tailwind token in this project |
| --- | --- | --- |
| Navy Blue (primary) | `#102B5C` | `navy-900` |
| Royal Blue (secondary) | `#246BCE` | `navy-500` |
| Orange (accent / main CTA) | `#FF8A24` | `saffron-500` |
| Off-white (page tint) | `#F5F8FC` | `navy-50` |
| Soft blue (sections) | `#DCE8F7` | `navy-100` |
| White | `#FFFFFF` | `white` |

- Fonts: **Manrope** (headings, heavy weight) and **Plus Jakarta Sans** (body).
- Orange is for primary calls to action and small accents only. No random extra colours, no excess gradients.
- Never hard-code hex values in components; use the tokens. Add a token first if one is missing.

## 6. Coding standards

- TypeScript strict; no `any` (use `unknown` + narrowing). No `// @ts-ignore` without a written reason.
- Server Components by default. Add `"use client"` only for state, effects or browser APIs.
- Named exports for components; one component per file; file name = component name (`CollegeCard.tsx`).
- Imports via the `@/` alias. No deep relative paths (`../../..`).
- Small functions, clear names, comments that explain **why**, not what.
- No dead code, no commented-out blocks, no `console.log` left behind (server `console.error` for real errors is fine).
- Format and structure should match the surrounding files.

## 7. Folder architecture guidelines

```
prisma/schema.prisma        database tables
src/app/(public)/           public website pages (marketing, SEO)
src/app/(admin)/admin/      staff console (noindex, authenticated)
src/app/(student)/student/  student portal (noindex, authenticated)
src/app/api/                thin route handlers only
src/components/ui/          small reusable pieces (Button, Card, Badge, Field, Section...)
src/components/layout/      Navbar, Footer, Logo, PortalShell
src/components/sections/    large page sections (Hero, FAQ...)
src/components/forms/       forms
src/data/                   static website content and college data
src/lib/                    shared helpers (db, api-response, validation)
src/server/validators|services|repositories/   backend logic (see section 12)
src/types/                  shared TypeScript types
docs/                       planning documents
.claude/skills/             role playbooks for Claude Code
```

Rules: new code goes in the folder that matches its job. Do not create new top-level folders without
telling the owner why. Route groups in `( )` do not change URLs.

## 8. Component reuse guidelines

1. **Search before you build.** Look in `src/components/ui` and `sections` first.
2. Extend an existing component with a prop before creating a near-duplicate.
3. Repeated markup (3+ times) becomes a component.
4. Components take typed props, hold no business logic, and never fetch data directly (pages/services do).
5. Every interactive component must work with keyboard and screen readers (see section 9).

## 9. Responsive design and accessibility rules

- **Mobile-first**: design for 360–390 px width first, then `sm` (640), `md` (768), `lg` (1024), `xl` (1280).
- No horizontal page scroll at any width (check `document.documentElement.scrollWidth`).
- Tap targets at least 44×44 px; body text at least 16 px; line length ≤ ~75 characters.
- Contrast: normal text ≥ 4.5:1, large text ≥ 3:1. Orange text on white fails — use navy text on orange buttons.
- Visible focus rings; semantic HTML (`nav`, `main`, `section`, headings in order, one `h1` per page).
- Images need meaningful `alt` (or `alt=""` when decorative); use `next/image` with `sizes`.
- Form inputs need real `<label>`s, error messages tied with `aria-describedby`, and `aria-invalid`.
- Respect `prefers-reduced-motion`. Animations are subtle and never block content.

## 10. SEO requirements

Details: `docs/SEO_STRATEGY.md`. Minimum for every public page:
- Unique `<title>` and meta description via the Next.js `metadata` export; canonical URL.
- One `h1`, logical heading order, descriptive link text.
- Server-rendered content (no content that exists only after client JavaScript).
- Open Graph tags; `sitemap.xml` and `robots.txt` (planned); structured data (JSON-LD) only for facts we can prove.
- Admin and student areas stay `noindex`.
- Never publish thin or unverified college pages just to rank. Never fabricate reviews, ratings or rankings.

## 11. Database guidelines

Details: `docs/DATABASE_PLAN.md`.
- Prisma + MySQL. Schema changes go through **migrations** only (never edit the live DB by hand).
- Never run migrations against a production database without the owner's explicit approval and a backup.
- IDs are `cuid()` strings; every table has `createdAt` / `updatedAt`.
- Index columns used in filters and joins. Use `select` to fetch only needed fields.
- Passwords are never stored in plain text. Sensitive fields (documents, phone numbers) are access-controlled.
- Money is stored as integers (paise) or Prisma `Decimal` — never floating point.
- Prefer soft states (status fields) over deleting business records (commissions, agreements, consents).

## 12. API development guidelines

- Route handlers in `src/app/api/**/route.ts` stay **thin**: parse → validate → call a service → respond.
- Flow: `route → validator → service → repository → database`. Only repositories import Prisma.
- Validate **all** input on the server (browser checks can be bypassed). Never trust client-supplied IDs, roles or prices.
- Responses use the shared envelope from `src/lib/api-response.ts`:
  `{ ok: true, data }` or `{ ok: false, error: { code, message, fields? } }`.
- Correct HTTP status codes (400 invalid, 401 not signed in, 403 not allowed, 404 missing, 429 too many, 500 server).
- Never leak stack traces, SQL or secrets in responses. Log details server-side only.
- Design for the future mobile app: stateless JSON, versionable (`/api/v1/...` when the mobile app begins).

## 13. Security and privacy requirements

Details: `docs/SECURITY_POLICY.md`. Non-negotiable:
- **Secrets only in environment variables.** `.env` is git-ignored; only `.env.example` (placeholders) is committed.
  Never print, log, commit or paste credentials, API keys or database URLs.
- Student personal information (name, phone, email, marks, address, documents) is protected: collect the minimum,
  restrict access by role, never expose it in URLs, logs, analytics or public pages.
- **Consent first:** contacting a student by call, SMS, WhatsApp or email requires recorded consent. Record when and how.
- **Student documents are private:** never publicly accessible URLs; access checked on every request.
- Authentication and role checks (`ADMIN`, `COUNSELLOR`, `STUDENT`) happen on the **server**, never only in the UI.
- Add rate limiting, spam protection and input length limits to public forms.
- Escape output (React does by default); never use `dangerouslySetInnerHTML` with user data.
- Follow India's Digital Personal Data Protection Act, 2023 principles (notice, consent, purpose limitation,
  deletion on request). This is guidance, not legal advice — recommend a lawyer review before launch.

### Business-integrity rules (apply to all content and code)

1. Never invent college rankings, recognition, accreditation, placement statistics, fees, admission dates or partnerships.
2. Label sample college data clearly as **DEMO** (UI badge and data flag).
3. Never promise or imply guaranteed admission.
4. Sponsored listings must be clearly labelled "Sponsored".
5. Show "partner" only if `College.hasAgreement` is true **and** a written agreement is on file.
6. Commission is tracked against the actual written agreement. Never mark commission **received** until the payment is
   actually received (record date and reference).
7. Public college information must be **verified** (source + verified date) before publication.
8. Testimonials are real, consented, and attributable — otherwise clearly marked demo.

## 14. Testing requirements

Details: `.claude/skills/qa-tester/SKILL.md`.
After any significant change, run: `npm run typecheck` and `npm run build`. Both must pass.
Also verify in the browser at mobile (375), tablet (768) and desktop (1280+): no horizontal overflow, forms validate,
navigation links work, no console errors. For API changes, test valid, invalid and unauthorised requests.
Report failures honestly with the real error text. Never claim "tested" for something not actually run.
(An automated test framework is added when backend logic exists; do not add one before then without approval.)

## 15. Git guidelines

- Branch: `main` is always deployable. Work on `feature/<short-name>`; fix on `fix/<short-name>`.
- **Commit only when the owner asks.** Small, focused commits; message format: `type: summary`
  (`feat`, `fix`, `docs`, `style`, `refactor`, `chore`), then a short plain-language body.
- Never commit `.env`, secrets, `node_modules`, `.next`, database dumps or student data.
- Never force-push, rewrite history, or delete branches/files without permission.
- Before committing: check `git status` and `git diff` for accidental secrets or unrelated changes.

## 16. Hostinger deployment considerations

Details: `docs/DEPLOYMENT_PLAN.md`. **Never deploy without the owner's explicit approval.**
- Target is Hostinger Cloud Startup (Node.js app + MySQL via hPanel). Confirm exact steps in hPanel at deploy time.
- Production env variables are set in hPanel, never committed.
- Prisma needs the right query-engine for Hostinger's OS (`binaryTargets` in `schema.prisma`) — verify at first deploy.
- Run `prisma migrate deploy` (not `migrate dev`) on the server, after a database backup.
- Keep the app memory-light; avoid heavy dependencies and background workers.
- Deploy to a staging/preview first when possible; have a rollback plan; test `/api/health` after deploy.

## 17. Beginner-friendly working procedure

The owner is a beginner. For **every** task:
1. Say what you are going to do, in simple words.
2. Inspect existing files before changing anything.
3. Give a short plan; list files to be created or changed.
4. Work in small steps.
5. Explain important changes simply; explain any technical word the first time you use it.
6. Run the appropriate checks.
7. Report errors honestly.
8. Summarise what was done and what is still pending.
9. **Stop and wait for approval before the next major task.** One major task at a time.

Ask the owner only for decisions that are truly theirs (business choices, spending, deployment, legal wording).
Never ask them to edit code. Give copy-paste commands in their own code block.

## 18. Avoiding unnecessary dependencies

- Prefer the platform (Next.js, React, Tailwind, Prisma, Node) over new packages.
- Before adding a package, state: what it does, why the platform is not enough, size, last release date, weekly
  downloads, licence. Get owner approval for anything beyond tiny dev tools.
- Use stable, maintained versions; pin deliberately. No beta/RC releases in production code.
- No UI kits, animation libraries or state managers unless clearly justified. No paid services without approval.
- Run `npm audit` periodically; do not run `npm audit fix --force` without approval.

## 19. Maintaining existing working code

- **Inspect before editing.** Prefer small, targeted edits over rewriting files.
- Do not overwrite working files unnecessarily; do not rename or move files without a reason and a plan.
- **Never delete existing work without permission.** If something seems obsolete, ask.
- Keep routes and URLs stable (SEO). If a URL must change, add a redirect and tell the owner.
- After a change, confirm previously working pages still work (build + smoke test).
- Keep the 6 public routes, the enquiry form validation and the college import script working.

## 20. Development roadmap

Order matters: **frontend first; backend and database only after the owner approves the frontend.**
Full detail: `docs/DEVELOPMENT_ROADMAP.md`.

| Phase | Goal | Status |
| --- | --- | --- |
| 0 | Public website (6 pages), design system, college import | Done (awaiting final owner sign-off on content) |
| 1 | Foundation: route groups, API skeleton, Prisma schema draft, README | Done (no DB connected) |
| 2 | Project skill system and documentation (this setup) | In review |
| 3 | Remaining frontend: college detail & comparison, search UX, portal screens (mock data), legal pages | Next, needs approval |
| 4 | Connect MySQL; migrations; store enquiries | After frontend approval |
| 5 | Authentication and roles; admin leads list | |
| 6 | Student portal (profile, shortlist, documents with privacy) | |
| 7 | Colleges data management; agreements and commission tracking | |
| 8 | SEO scale-up, analytics, PWA install/offline basics | |
| 9 | Hardening, QA, staging, Hostinger deployment | Only with explicit approval |
| 10 | Android app (reusing the API) | Future |

### Current working plan: UI first

All screens are built first with **local demo data** in six milestones (design system; public site; student portal; admin CRM incl. the
Advertisement module; responsive/interaction audit; full UI test and build). No backend, database, real login, uploads, payments or external
services until the owner approves the whole UI. Each milestone ends with a summary and a wait for approval. Status of every page:
`docs/UI_PAGE_CHECKLIST.md`. Advertising rules: `docs/ADVERTISEMENT_MODULE_PLAN.md`.

Demo-screen rules: label demo data **DEMO** (`DemoBadge`/`DemoNotice`); never show fake "saved"/"sent" success messages; money statuses on demo
screens carry "(Demo)"; shared components live in `src/components/ui` (see `docs/DESIGN_SYSTEM.md`) — reuse them, and use `DataTable` only inside client components.
Advertising rules: every paid placement is labelled Sponsored/Advertisement; ads need admin approval; expired ads never show; paid placement never
alters organic ordering; ad payment is never shown as confirmed without a confirmation record.

## Skills available (in `.claude/skills/`)

`project-architect`, `ui-ux-designer`, `nextjs-developer`, `frontend-developer`, `backend-developer`,
`database-architect`, `seo-specialist`, `lead-management`, `crm-specialist`, `security-expert`, `qa-tester`,
`hostinger-deployment`. Each explains when to use it and how it cooperates with the others. For a task that spans
roles, start with `project-architect`.
