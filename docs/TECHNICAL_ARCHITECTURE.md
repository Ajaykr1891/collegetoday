# Technical Architecture — College Today

> Planning document. Describes how the system is organised and how it will grow.

## 1. Style: modular monolith

One Next.js application containing clearly separated modules. No microservices, queues or extra servers until real
load or a real need appears (and then only with the owner's approval). Simple means cheaper to host, easier to understand,
and safer for a beginner owner.

## 2. Stack (current)

Next.js App Router, React, TypeScript (strict), Tailwind CSS v4, `lucide-react`, Prisma 6 + MySQL (not yet connected),
Git/GitHub. Hosting target: Hostinger Cloud Startup. PWA manifest exists; mobile app later.

## 3. Application layout

```
src/app/
  layout.tsx            fonts + global metadata only
  (public)/             marketing website (SEO)
  (admin)/admin/        staff console (noindex, authenticated later)
  (student)/student/    student portal (noindex, authenticated later)
  api/                  JSON endpoints
src/components/{ui,layout,sections,forms}
src/data/               static content and college data
src/lib/                db client, response helpers, validation
src/server/{validators,services,repositories}
src/types/
prisma/schema.prisma
```

Route groups in brackets organise code and layouts but do not change URLs.

## 4. Request flow (backend)

```
Browser / future mobile app
   -> route.ts        (parse request, send response)
   -> validator       (input is valid? never trust the client)
   -> authorisation   (who are you, what may you do?)  [added with login]
   -> service         (business rules)
   -> repository      (the only code that talks to Prisma)
   -> MySQL
```

API replies always use one envelope (`src/lib/api-response.ts`):
`{ ok: true, data }` or `{ ok: false, error: { code, message, fields? } }`.

Current endpoints: `GET /api/health`, `POST /api/enquiries` (returns 503 until a database is configured).

## 5. Rendering strategy

- Public pages: server-rendered/prerendered for speed and SEO.
- Interactive islands only where needed: enquiry form, college explorer, navigation menu, FAQ accordion.
- Admin/student: dynamic, authenticated, never cached publicly.

## 6. Data sources

- Static TypeScript content in `src/data` for website copy.
- Colleges: CSV -> `scripts/import-colleges.mjs` -> `src/data/colleges.imported.json` (temporary).
  When the database is live, colleges move into MySQL and are managed in the admin console; the CSV importer feeds the database
  instead of JSON. Imported rows remain **unverified** until a person verifies them.

## 7. Authentication and roles (planned)

Roles: `ADMIN`, `COUNSELLOR`, `STUDENT`. Server-side session (secure httpOnly cookie). Passwords hashed with argon2id/bcrypt.
Authorisation checked in every protected route and service by role and ownership. Details in `SECURITY_POLICY.md`.

## 8. Mobile and PWA plan

1. Today: web manifest and responsive design.
2. Next: service worker for basic offline/installability, only after core features are stable.
3. Later: Android app reusing the same JSON API, versioned under `/api/v1`. Business rules stay in services, not UI.

## 9. Files and documents

Student documents are never stored in `public/` or in MySQL. Planned: private storage location on the server (or an approved
object store later), database holds only metadata and a storage key; downloads go through an authorised route.

## 10. Observability

Server-side error logging without personal data; `/api/health` for uptime checks; simple admin audit log for sensitive actions.

## 11. Dependency policy

Prefer the platform. New packages need justification (what, why, size, maintenance, licence) and owner approval for anything
beyond tiny dev tools. No beta/RC releases in production code.

## 12. Decisions log

| Decision | Reason |
| --- | --- |
| Modular monolith | Simplicity, low hosting cost, beginner-friendly |
| Prisma 6 (not the newest release candidate) | Stable and well documented for MySQL |
| `relationMode = "prisma"` with explicit `@@index` on foreign keys | Works on hosting where database-level foreign keys may be restricted |
| Route groups for public/admin/student | Separate layouts and protection without changing URLs |
| Thin routes, services, repositories | Same logic reusable by web and the future mobile app |
