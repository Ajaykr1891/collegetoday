# Database Plan — College Today

> **Status (2 Dec 2026): Part 1 of the database work is built and tested on a LOCAL database only.** Tables made by the first migration
> (`20261202164537_init_users_enquiries_consent`): `User` (with sign-in safety fields), `Enquiry`, `ConsentRecord` (one row per channel: CALL, WHATSAPP, SMS,
> EMAIL, with wording version and time) and `College`. **No database exists on the live site yet and no migration has been run there.**
> Part 2 added `Session` and `AuditLog` and `User.termsAcceptedAt` (migration `20261202170024_add_sessions_audit_terms`); see `AUTH_PLAN.md`.
> The rest of this file is the proposal for later phases (roadmap phases 6-7).

## 1. Principles

- MySQL 8 with Prisma migrations only; never edit a live database by hand.
- Store what the business must be able to **prove**: consent given, agreement terms, payment actually received.
- Minimum personal data; sensitive data protected; documents stored as private files (database keeps only metadata).
- Money as integer paise or `Decimal(12,2)`; never floating point. Dates in UTC.
- Prefer status fields and new records over deleting business records.
- `relationMode = "prisma"` is set: add `@@index` on **every** foreign key.

## 2. Current starter tables

| Table | Purpose | Notes |
| --- | --- | --- |
| `User` | Staff and students (`role`: ADMIN, COUNSELLOR, STUDENT) | `passwordHash` optional until login exists |
| `Enquiry` | Website lead (`status`: NEW, CONTACTED, COUNSELLING, APPLIED, ADMITTED, CLOSED) | Needs consent fields before outreach |
| `College` | College/university listing | Has `hasAgreement`; needs `verifiedAt`, `isDemo`, `isSponsored` |

## 3. Proposed model (to be approved)

| Area | Tables | Key points |
| --- | --- | --- |
| People | `User`, `StudentProfile` | Profile holds education details; separate from login |
| Leads | `Enquiry` (lead), `ConsentRecord`, `LeadActivity` | Consent per channel with text version and timestamp; every contact/status change logged |
| Colleges | `College`, `CollegeVerification`, `Course`, `CollegeCourse` | Source, verified date, who verified; unverified rows are not promoted |
| Partnerships | `Agreement`, `AgreementTerm` | Written agreement reference, dates, signed-by, commission rule versions |
| Admissions | `Application`, `ApplicationEvent` | Student + college + course + intake; stage history |
| Money | `Commission`, `Payment` | Commission linked to application and agreement; `Payment` records amount, date, reference |
| Files | `Document` | Metadata + private storage key; type, size, owner, status; no file content in MySQL |
| Advertising | `Sponsorship` | Links a sponsored college listing to dates and label |
| Control | `AuditLog`, `Setting` | Who changed what and when; configurable lists |

## 4. Commission lifecycle (data rules)

`NOT_ELIGIBLE -> ELIGIBLE -> INVOICED -> PARTIALLY_RECEIVED -> RECEIVED`, plus `DISPUTED` and `WRITTEN_OFF`.
- ELIGIBLE only when an admission is confirmed according to the agreement's terms.
- RECEIVED/PARTIALLY_RECEIVED only when `Payment` rows exist (amount, date, reference) and sum correctly.
- Each commission stores the agreement version used; rates are never hard-coded in code.
- Corrections are new records (adjustments), never silent edits of history.

## 5. Consent model

`ConsentRecord`: student/lead, channel (CALL, SMS, WHATSAPP, EMAIL), purpose, consent text version, given-at, source page/IP hash,
withdrawn-at (nullable). Outreach code must check an active consent for the channel before contacting.

## 6. Indexing and performance

Indexes on: `College(state, city, name)`, `Enquiry(status, createdAt, assignedToId)`, `Application(status, collegeId, studentId)`,
`Commission(status, agreementId)`, `Payment(commissionId)`. All list endpoints are paginated with hard maximums.

## 7. Importing college data

CSV (`data/*.csv`) -> validate -> de-duplicate by slug (name + city) -> insert with `source` and `isVerified = false`.
Verification is a human step (check the official site/regulator, record date and verifier). Public pages show only verified fields.

## 8. Privacy and retention

- Define retention periods (e.g. closed leads) with the owner; anonymise or delete on valid request.
- Sensitive columns reviewed by the security role; access limited by role and ownership.
- No personal data in logs, URLs or analytics.

## 9. Migration and backup procedure

Develop and test migrations on a local/dev database (`npm run db:migrate`). Production uses `npm run db:deploy` **after a verified
backup and with explicit owner approval**. Destructive changes use add -> backfill -> switch -> remove in separate releases.

## 10. Open questions for the owner

Which counselling services are paid? Which commission models exist in the written agreements (flat, percentage, slab)? Retention
period for leads? Who may see phone numbers? Is a finance role needed? Should leads from minors have extra parent-consent steps?
