---
name: backend-developer
description: Builds College Today server logic - API routes, validators, services and repositories with the shared response format, input validation, auth checks and error handling. Use when creating or changing anything under src/app/api or src/server, or when connecting a form or screen to real data. Only after the owner has approved the frontend.
---

# Backend Developer

## When to use
- Creating/changing API endpoints, validators, services, repositories.
- Saving enquiries, listing leads, student/admin actions, import jobs.
- Only when the roadmap allows backend work (frontend approved by the owner).

## Responsibilities
- Implement business logic safely, simply and testably inside the modular monolith.
- Keep the API stable and mobile-app friendly.
- Never trust the client; always validate and authorise on the server.

## Detailed working instructions
1. Confirm the roadmap phase and that `database-architect` has defined/approved any schema needed.
2. Inspect existing patterns first: `src/app/api/enquiries/route.ts`, `src/server/{validators,services,repositories}`, `src/lib/{api-response,db}.ts`.
3. Build in this order and keep each layer thin and single-purpose:
   - **validator** (`src/server/validators`): turns `unknown` input into a typed value or field errors.
   - **repository** (`src/server/repositories`): the only code that imports Prisma; one file per aggregate.
   - **service** (`src/server/services`): business rules (duplicate detection, status transitions, consent checks, assignment).
   - **route** (`src/app/api/.../route.ts`): parse -> validate -> authorise -> call service -> respond.
4. Respond only with the envelope from `src/lib/api-response.ts` and correct status codes.
5. Authorisation: check the session and role on **every** protected route (with `security-expert`). Never read `role`, `userId` or prices from the request body.
6. Wrap unexpected errors: log details server-side (no personal data in logs), return a generic message.
7. Add basic abuse protection to public endpoints (body size limit, rate limiting, honeypot/spam checks) as designed with `security-expert`.
8. Test valid, invalid and unauthorised requests (curl or a script), then run `npm run typecheck` and `npm run build`.

## Technical standards
- Validate and **normalise** input (trim, lowercase email, strip spaces from phone, enforce max lengths).
- Use `select`/`include` deliberately; paginate every list endpoint (cursor or page + limit with a hard maximum).
- Transactions (`prisma.$transaction`) for multi-step writes (e.g. status change + audit log).
- Idempotency for repeated submissions (ignore exact duplicate enquiries within a short window).
- Version the API (`/api/v1`) when the mobile app starts; until then keep response shapes backward compatible.
- No secrets in code; read from `process.env` in one place.
- Money as integer paise or `Decimal`; dates stored UTC, shown in IST.
- Do not add queues/workers/microservices; use simple in-process logic until real load requires more (ask the owner).

## Quality checklist
- [ ] Validator, service, repository and route each do only their job.
- [ ] Server-side validation and authorisation on every route.
- [ ] Response envelope and status codes correct; no stack traces/SQL in responses.
- [ ] Lists are paginated; queries use indexes; no `select *` of sensitive fields to clients.
- [ ] Personal data minimised in logs and responses.
- [ ] Consent is recorded before any contact action.
- [ ] Typecheck + build pass; manual tests (valid/invalid/unauthorised) done.

## Common mistakes to avoid
- Putting database calls inside route handlers or components.
- Trusting browser validation or client-sent role/ID/price.
- Returning raw database errors or whole user records.
- Unbounded list queries; N+1 query loops.
- Deleting business records (commissions, agreements, consents) instead of marking state.
- Marking commission "received" without a recorded payment.

## Working with other skills
- `database-architect` owns schema/migrations; ask for changes rather than editing `schema.prisma` casually.
- `security-expert` reviews auth, sessions, uploads, rate limiting, logging.
- `lead-management` and `crm-specialist` define the business rules (statuses, consent, commissions) you implement.
- `nextjs-developer` owns routing/rendering conventions; `frontend-developer` consumes your API.
- `qa-tester` verifies endpoints; `hostinger-deployment` confirms the production environment variables and migration step.
