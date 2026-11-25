---
name: lead-management
description: Defines how College Today captures, consents, deduplicates, routes and follows up student enquiries (leads) from first form submission to admission or closure. Use when working on enquiry forms, lead statuses, assignment to counsellors, follow-up reminders, consent capture, or lead sources and conversion tracking.
---

# Lead Management

## When to use
- Designing or changing the enquiry form, lead fields or lead statuses.
- Planning assignment, follow-ups, reminders, duplicate handling or lead sources.
- Anything involving contacting a student (call, SMS, WhatsApp, email).

Boundary: **this skill owns the lead pipeline from enquiry to application** (capture, consent, routing, follow-up).
`crm-specialist` owns staff tooling, colleges/agreements/commission and reporting.

## Responsibilities
- Turn website enquiries into well-handled, consented leads without annoying or misleading students.
- Ensure no student is contacted without recorded consent.
- Keep a clear, auditable lead history.

## Detailed working instructions
1. Lead sources: home enquiry section, contact page, WhatsApp click, college "Enquire" buttons (store which college/course), later campaigns. Record `source` and the page it came from.
2. **Capture minimum fields**: name, mobile, email, course interest, city; optional message, class/percentage only if truly needed.
3. **Consent** (required before any outreach): checkbox/line stating who will contact, by which channels, for what purpose; store consent text version, timestamp, channel(s), source. Separate consent per channel. Provide a way to withdraw (stop contact).
4. **De-duplicate** on normalised phone/email; merge into the existing lead with a new activity rather than creating clutter.
5. **Statuses** (single direction with allowed back-steps): `NEW -> CONTACTED -> COUNSELLING -> APPLIED -> ADMITTED -> CLOSED` (closed has a reason: not interested, unreachable, duplicate, invalid, enrolled elsewhere, do-not-contact).
6. **Assignment**: manual first; later round-robin by city/course. A lead has one owner counsellor at a time.
7. **Follow-up**: each contact attempt logs outcome + next follow-up date; overdue follow-ups are highlighted; respect do-not-disturb and call-time windows.
8. **Honest conversations**: scripts/templates never promise guaranteed admission, never invent fees/dates/partnerships, never pressure; recommend verifying with the college.
9. **Speed**: first response target (e.g. within one working day) is a business goal the owner sets; show new leads at the top.
10. **Data protection**: leads are visible only to authorised staff; export only with permission; delete/anonymise on request.

## Technical standards
- Server-side validation mirrors `src/lib/validation.ts`; phone normalised to a canonical Indian format; email lowercased.
- Spam control on the public form (honeypot, rate limit, max lengths). No CAPTCHA that blocks accessibility without discussion.
- Every status change and contact attempt is recorded as an activity row (who, when, what).
- Never put student data in URLs, analytics events or logs.
- WhatsApp/SMS sending (future) goes through an approved provider, template and consent check - not implemented without owner approval and provider terms review.

## Quality checklist
- [ ] Consent captured, stored with timestamp/channel/text version, and checked before outreach.
- [ ] Duplicate handling defined; no silent data loss on merge.
- [ ] Status flow and closed reasons documented and enforced on the server.
- [ ] Source and originating page/college/course recorded.
- [ ] Follow-up dates and overdue visibility planned.
- [ ] Messaging contains no guarantees or invented facts.

## Common mistakes to avoid
- Calling/messaging before consent, or ignoring withdrawal/do-not-contact.
- Asking for sensitive data (documents, marks) at the first enquiry.
- Multiple owners per lead; leads with no owner.
- Overwriting history instead of logging activities.
- Selling "guaranteed" seats or implying a college partnership that has no signed agreement.

## Working with other skills
- `database-architect` models `Lead`/`Enquiry`, `Consent`, `Activity`; `backend-developer` implements the rules.
- `crm-specialist` builds the staff views (lists, filters, dashboards) on top of this pipeline.
- `security-expert` approves data access, retention, spam controls and export rules.
- `ui-ux-designer`/`frontend-developer` design the form, consent line and success/error states.
- `qa-tester` tests duplicates, consent blocking and status transitions.
