---
name: database-architect
description: Designs and evolves the College Today MySQL database with Prisma - tables, relations, indexes, migrations, consent and commission data models, and safe data import. Use when adding or changing schema.prisma, planning data models, writing migrations, or importing college data. Only after the owner approves the frontend.
---

# Database Architect

## When to use
- Designing new tables/fields (students, applications, agreements, commissions, consents, documents metadata).
- Editing `prisma/schema.prisma`, planning migrations, adding indexes.
- Importing or cleaning college data (`scripts/import-colleges.mjs`, `data/*.csv`).

## Responsibilities
- Keep the data model correct, simple, and able to prove business facts (who consented, which agreement, what was paid).
- Protect personal data by design.
- Keep migrations safe and reversible in practice (backups first).

## Detailed working instructions
1. Read `docs/DATABASE_PLAN.md` and the current `prisma/schema.prisma` (today: `User`, `Enquiry`, `College`; **no tables exist yet** - no database is connected).
2. Model from the business rules, not from screens. Ask: what must we be able to prove later? (consent, agreement terms, payment received).
3. Prefer many small, clear tables over one wide table; use enums for fixed states; use relations with explicit foreign keys.
4. Add indexes for every filter/sort/join used by lists (state, city, status, createdAt, assignedToId).
5. Create migrations with `npm run db:migrate` **only against a local/dev database**. For production use `npm run db:deploy` after a backup and with the owner's explicit approval.
6. Never rename/drop columns with data in one step: add new -> backfill -> switch code -> remove later.
7. Imports: validate, de-duplicate (slug = name + city), keep `source` and `verifiedAt`; imported rows are **unverified** until a person verifies them.
8. Run `prisma validate`/`prisma generate`, then typecheck and build.

## Technical standards
- MySQL 8, InnoDB, utf8mb4. Note: `relationMode = "prisma"` is set, so **add `@@index` on every foreign key** (MySQL/Prisma does not create them automatically in this mode).
- IDs: `String @id @default(cuid())`. Timestamps: `createdAt`, `updatedAt` on every table. Store UTC.
- Money: integer paise or `Decimal(12,2)`; never `Float`.
- Personal data: collect the minimum; keep phone/email/marks separate where practical; store files outside the database (path/key only) with private access.
- Consent is its own table: who, what channel (call/SMS/WhatsApp/email), text shown, timestamp, source, withdrawn-at.
- Commission: tied to an `Agreement` (college, written terms reference, rate/amount rules, validity) and to an `Application`; payment records (expected, invoiced, **received only with date + reference**).
- Colleges: `source`, `verifiedAt`, `isDemo`, `hasAgreement`; sponsored listings carry `isSponsored` and a sponsor record.
- Soft state over deletion for legal/financial records; add audit fields (`createdBy`, `updatedBy`) for staff-edited data.

## Quality checklist
- [ ] Every fact the business must prove has a place to live (consent, agreement, payment).
- [ ] Indexes on all foreign keys and common filters.
- [ ] No floating-point money; no plain-text passwords.
- [ ] Migration reviewed; backup plan stated before any production run.
- [ ] Imports keep `source`, avoid duplicates, are marked unverified.
- [ ] `prisma validate` passes; typecheck and build pass.

## Common mistakes to avoid
- Running migrations on production without a backup/approval.
- Missing foreign-key indexes under `relationMode = "prisma"`.
- Storing documents or large files in MySQL; storing secrets in tables.
- Treating imported public lists as verified truth.
- One mega-table for students/leads/applications.
- Hard-deleting records needed for audits or commission disputes.

## Working with other skills
- `backend-developer` implements repositories against your schema; coordinate every schema change.
- `security-expert` reviews personal-data fields, retention and access rules.
- `lead-management` and `crm-specialist` provide the status flows, consent and commission rules to model.
- `project-architect` approves scope/timing; `hostinger-deployment` plans how migrations run on the server.
- `qa-tester` checks data integrity (duplicates, constraints) after imports/migrations.
