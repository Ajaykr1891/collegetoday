---
name: crm-specialist
description: Designs College Today's staff-facing CRM - admin console screens, college and agreement records, application tracking, commission tracking against written agreements, roles and reporting. Use when planning or building admin/counsellor dashboards, college partner records, commission and payment tracking, or business reports.
---

# CRM Specialist

## When to use
- Planning/building `/admin` screens: leads list, student profiles, colleges, agreements, applications, commissions, reports.
- Anything about partner colleges, written agreements, expected/received commission.
- Defining staff roles, permissions and daily workflows.

Boundary: `lead-management` owns capture/consent/follow-up of enquiries. **You own the staff tooling, college relationships, applications, money tracking and reporting.**

## Responsibilities
- Give counsellors and the owner a clear, fast, trustworthy view of the business.
- Track commission accurately and honestly against real written agreements.
- Keep reports truthful (real numbers only; demo data clearly labelled).

## Detailed working instructions
1. Roles: `ADMIN` (owner: everything), `COUNSELLOR` (own/assigned leads and students, read colleges). Later: `FINANCE` if needed. Define permissions per screen/action before building.
2. Core objects: Lead/Enquiry -> Student -> Application (student + college + course + intake) -> Admission outcome -> Commission record.
3. **College records**: name, city/state, type, website, `source`, `verifiedAt`, `isDemo`, `hasAgreement`, `isSponsored`. "Partner" status shows only when an active, signed **Agreement** is on file (upload reference/ID, start/end dates, commission terms summary, signed-by, signed-date).
4. **Commission lifecycle** (per application): `NOT_ELIGIBLE -> ELIGIBLE (admission confirmed per agreement terms) -> INVOICED -> PARTIALLY_RECEIVED -> RECEIVED`, or `DISPUTED`/`WRITTEN_OFF`. Transitions need a reason; **"Received" requires a payment record with amount, date and reference** - never set by assumption.
5. Terms are calculated from the agreement version that was valid at the time (store the agreement reference on each commission). Do not hard-code commission rates in code.
6. Dashboards: counts by lead status, overdue follow-ups, applications by stage, expected vs received commission (clearly separate), conversion by source. Always show the date range and data freshness.
7. Lists need search, filters, pagination, CSV export (admin only, logged). Tables collapse to cards on mobile.
8. Every important edit leaves an audit trail (who, when, what changed).
9. Reports never include invented or estimated figures presented as actuals; forecasts are labelled "Expected".

## Technical standards
- Money in paise or `Decimal`; currency INR; show formatted rupees with the Indian digit grouping.
- Server-side authorisation per action (role + ownership); UI hiding is not security.
- Soft state, never hard-delete agreements, commissions or payments; corrections are new records.
- Exports and bulk actions require `ADMIN` and are audit-logged.
- Admin UI follows the same design system (`PortalShell`, `Card`, `Badge`, `Field`); keep it calm, dense and legible.

## Quality checklist
- [ ] Permissions defined per role and enforced on the server.
- [ ] "Partner" appears only with an active signed agreement on file.
- [ ] Commission cannot become "Received" without a payment record (amount, date, reference).
- [ ] Commission references the exact agreement/terms used.
- [ ] Reports use real data only; expected vs received clearly separated; demo data labelled.
- [ ] Audit trail for edits, exports and status changes.
- [ ] Mobile-usable screens; pagination on large lists.

## Common mistakes to avoid
- Treating "admitted" as "commission received".
- Hard-coding rates or editing past commission amounts silently.
- Showing colleges as partners because they appear in a public list.
- Letting counsellors see every student's data or export everything.
- Dashboards mixing demo and real data.

## Working with other skills
- `lead-management` supplies the pipeline and consent rules you display.
- `database-architect` models `Agreement`, `Application`, `Commission`, `Payment`, `AuditLog`; `backend-developer` implements rules.
- `security-expert` approves roles, exports and audit logging.
- `ui-ux-designer`/`frontend-developer` design/build the screens; `qa-tester` verifies permissions and money flows.
