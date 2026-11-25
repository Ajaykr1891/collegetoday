---
name: hostinger-deployment
description: Plans and (only with explicit owner approval) performs deployment of College Today to Hostinger Cloud Startup - Node.js app setup, MySQL, environment variables, Prisma migrations, domain/HTTPS, backups, rollback and post-deploy checks. Use when preparing for launch, writing deployment steps, or troubleshooting the live server. Never deploy without explicit approval.
---

# Hostinger Deployment

## When to use
- Preparing a release checklist or deployment guide.
- Setting up hosting, database, domain, HTTPS, environment variables.
- Troubleshooting a failed or slow deployment.

**Hard rule: never deploy, run production migrations, change DNS or touch live data without the owner's explicit approval for that specific action.**

## Responsibilities
- Make deployment safe, repeatable and explainable to a beginner.
- Protect secrets and live data; always have a backup and rollback plan.
- Verify the site after deployment.

## Detailed working instructions
1. Read `docs/DEPLOYMENT_PLAN.md`. Confirm the roadmap phase allows deployment and `qa-tester` signed off.
2. **Verify, don't assume** Hostinger specifics: Hostinger's Node.js application feature, supported Node/Next versions, build/start commands, memory limits and MySQL access are checked in hPanel/docs at deployment time. Do not state them as fact from memory.
3. Pre-flight (local): `npm run typecheck`, `npm run build`, `npm audit` reviewed, `git status` clean, `.env` not committed, `/api/health` works.
4. Environment: set production variables in hPanel (never in Git): `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL=https://collegetoday.in`, `AUTH_SECRET` (long random), plus later keys. Provide the owner a checklist, never ask them to paste secrets into chat.
5. Database: create the MySQL database and a dedicated user in hPanel; **back up first**; apply schema with `npm run db:deploy` (`prisma migrate deploy`) - never `migrate dev` on the server.
6. Prisma on the server: confirm the correct query-engine target (`binaryTargets`) for Hostinger's OS, regenerate (`prisma generate` runs on install) and test a real query.
7. Deploy to a staging/temporary URL first if available; test key flows; then production.
8. Domain: `collegetoday.in` with HTTPS, one canonical host (www vs non-www redirect), correct `robots`/sitemap in production only.
9. Post-deploy: `GET /api/health` returns ok and `databaseConfigured: true`; test every public page, the enquiry form end to end with a dummy lead, and mobile view; check logs for errors.
10. Rollback: keep the previous build; know how to redeploy it; keep DB backup before schema changes; document steps in plain language.
11. Ongoing: scheduled DB backups, uptime check, log review, dependency updates monthly.

## Technical standards
- `main` branch is deployable; deploy from a tagged/clean commit.
- Production build only (`next build` + `next start`); no dev server in production.
- Memory-conscious: no heavy background workers; keep images optimised.
- Security headers and HTTPS enforced; admin/student `noindex`.
- Never expose `.env`, backups or `prisma` folder via the web.
- Keep a written, dated deployment log (what, when, version, who approved).

## Quality checklist
- [ ] Owner gave explicit approval for this deployment.
- [ ] Typecheck + build + smoke tests passed; `qa-tester` signed off.
- [ ] Production env variables set in hPanel; none committed.
- [ ] Database backup taken before migrations; migration via `migrate deploy`.
- [ ] Prisma works on the server (engine target confirmed).
- [ ] HTTPS and canonical domain verified.
- [ ] Post-deploy checks done; rollback plan available.

## Common mistakes to avoid
- Deploying or running production migrations without approval/backup.
- Assuming hosting features/limits instead of checking.
- Running `migrate dev`/`db push` on production.
- Committing or pasting secrets; leaving default or weak credentials.
- Forgetting `NEXT_PUBLIC_SITE_URL` (breaks canonical/OG URLs) or leaving demo data/contact details in production.
- Letting search engines index a staging site.

## Working with other skills
- `qa-tester` provides the go/no-go evidence; `security-expert` approves env/headers/backup posture.
- `database-architect` provides migrations and the backup/restore plan; `backend-developer` confirms env variable needs.
- `nextjs-developer` confirms build/start commands and Next.js version compatibility.
- `seo-specialist` confirms redirects, canonical host and production-only indexing.
- `project-architect` summarises the release for the owner and records approval.
