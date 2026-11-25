# Deployment Plan — College Today (Hostinger Cloud Startup)

> Planning document. **Nothing is deployed. Never deploy, run production migrations, or change DNS without the owner's explicit approval
> for that specific action.** Hostinger-specific steps below must be **verified in hPanel/official Hostinger documentation at deployment time**;
> they are a plan, not confirmed facts.

## 1. Target

Domain `collegetoday.in`, Hostinger Cloud Startup, Node.js application plus MySQL database. Production runs `next build` + `next start`.

## 2. Prerequisites (before any deployment)

- Owner approval for deployment.
- Frontend approved; for the first deployment with a database, backend phases signed off by `qa-tester` and `security-expert`.
- `npm run typecheck` and `npm run build` pass locally; `npm audit` reviewed.
- Git clean; `.env` not committed; real contact details present; DEMO/sample content decisions made (no demo data presented as real).
- A written rollback plan and a database backup procedure.

## 3. Hosting checklist (verify with Hostinger)

1. Confirm Node.js version support (project needs Node 20.9+; developed on 24) and how Node apps are created/started in hPanel.
2. Confirm build and start commands and where logs appear.
3. Confirm memory/CPU limits suit a Next.js app; keep the app lightweight.
4. Confirm MySQL: create database and a dedicated user with only the needed privileges; note host and port.
5. Confirm how to set environment variables in hPanel.
6. Confirm domain, DNS and free SSL, and the www/non-www canonical redirect.

## 4. Environment variables (set in hPanel, never in Git)

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | MySQL connection (secret) |
| `NEXT_PUBLIC_SITE_URL` | `https://collegetoday.in` (canonical, Open Graph) |
| `AUTH_SECRET` | Signs sessions (long random, secret) — when login exists |
| `NEXT_PUBLIC_API_BASE_URL` | Only if the API is on another host |

The owner enters secrets directly in hPanel; they are never pasted into chat or files in the repository.

## 5. Database and Prisma

- Back up first. Apply schema with `npm run db:deploy` (`prisma migrate deploy`). Never `migrate dev` or `db push` on production.
- Confirm Prisma's query engine matches the server OS (`binaryTargets` in `schema.prisma`), then run a real query via `/api/health` extensions or a test enquiry.
- After deploy, test inserting and removing a clearly fake lead.

## 6. Deployment steps (high level)

1. Final local checks. 2. Tag the release in Git. 3. Back up the database. 4. Upload/deploy the code (Git integration or archive, per Hostinger).
5. Set environment variables. 6. Install dependencies and build on the server (or deploy the built output per Hostinger's method).
7. Run `npm run db:deploy`. 8. Start the app. 9. Point the domain and enable HTTPS. 10. Post-deploy checks.

## 7. Post-deployment checks

- `GET /api/health` returns ok with `databaseConfigured: true`.
- All public pages load; mobile layout fine; no console errors.
- Enquiry form end-to-end with a fake lead; the team receives it; consent stored.
- `robots.txt` and `sitemap.xml` correct; admin/student `noindex`; canonical host correct.
- Security headers and HTTPS verified; no `.env`, backups or source maps exposed.
- Search Console property added and sitemap submitted (owner task, explained simply).

## 8. Rollback

Keep the previous release available; redeploy it if checks fail. For database problems, restore from the pre-migration backup (tested beforehand).
Record every deployment in a dated log (version, who approved, what changed).

## 9. Operations

Scheduled database backups; uptime monitoring on `/api/health`; periodic log review; monthly dependency update review; yearly domain/hosting renewal reminders.

## 10. Staging

Use a staging subdomain or temporary URL if the plan allows; mark it `noindex`; use fake data only.

## 11. Open questions

Exact Hostinger Node/Next support and deployment method; whether a staging site is included; backup features of the plan; where private documents will be stored
(server folder outside the web root versus an object store); email sending method for notifications.
