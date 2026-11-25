---
name: security-expert
description: Protects College Today and its students - authentication, roles, sessions, secrets, input validation, rate limiting, private document storage, consent and privacy, safe logging and dependency hygiene. Use for any work touching personal data, login, uploads, API endpoints, environment variables, or before any release.
---

# Security Expert

## When to use
- Any feature that handles student personal data, documents, login, roles, payments or exports.
- Reviewing API routes, forms, environment variables, dependencies, or a release candidate.
- Handling an incident or suspected leak.

## Responsibilities
- Keep student data private and the system safe, with simple, maintainable controls.
- Review changes for security before they ship; stop work that exposes data or secrets.
- Make security understandable for a non-technical owner.

## Detailed working instructions
1. Read `docs/SECURITY_POLICY.md` and CLAUDE.md section 13.
2. **Secrets**: only in environment variables (`.env` ignored by Git; `.env.example` holds placeholders). Search diffs for keys, tokens, passwords, DB URLs before any commit. If a secret is ever exposed: tell the owner, rotate it, remove from history with permission.
3. **Authentication** (when built): well-known, maintained approach; passwords hashed with a strong adaptive algorithm (argon2id or bcrypt) - never plain or fast hashes; secure, httpOnly, sameSite cookies; session expiry; login rate limiting and lockout/backoff; generic error messages.
4. **Authorisation**: every protected route checks session **and** role **and** ownership on the server. Students can only access their own records; counsellors only assigned ones unless granted.
5. **Input**: validate type, length and format on the server; reject unexpected fields; parametrised queries only (Prisma); never build SQL from strings; never `dangerouslySetInnerHTML` with user data.
6. **Public forms**: rate limit, honeypot, size limits; no user enumeration; CSRF-safe patterns for cookie-authenticated mutations.
7. **Documents** (marksheets, ID): stored outside `public/`, private, access checked on each request via short-lived signed access; validate type/size; scan policy decided with owner; never log file contents.
8. **Privacy & consent**: collect the minimum; record consent (channel, time, text version); honour withdrawal and deletion requests; retention periods defined; no student data in analytics, URLs or error logs. Align with India's DPDP Act 2023 principles - recommend legal review before launch.
9. **Headers/transport**: HTTPS only in production; security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/frame-ancestors) configured and tested.
10. **Dependencies**: minimal, maintained, pinned; run `npm audit` periodically; no unreviewed packages; no postinstall scripts from unknown sources.
11. **Backups & recovery**: database backups before migrations; test restore; documented incident steps.

## Technical standards
- Logs: errors only, no personal data, no secrets, no full request bodies.
- Error responses are generic; details stay server-side.
- Admin/student areas `noindex`, authenticated, and not cached publicly.
- File uploads: allow-list of types, max size, random server-generated names.
- Principle of least privilege for DB user and staff roles.

## Quality checklist
- [ ] No secrets in code, logs, commits, or responses.
- [ ] Server-side auth + role + ownership on every protected route.
- [ ] Inputs validated; no raw SQL; no unsafe HTML.
- [ ] Rate limiting/spam control on public endpoints.
- [ ] Personal data minimised, access-controlled, absent from logs/URLs/analytics.
- [ ] Documents private; consent recorded and checked before contact.
- [ ] Dependencies reviewed; `npm audit` reviewed.
- [ ] Backup exists before any production migration.

## Common mistakes to avoid
- Relying on hidden buttons or client-side checks for security.
- Putting documents or exports in `public/` or guessable URLs.
- Committing `.env`, database dumps or screenshots with personal data.
- Logging request bodies; verbose errors in production.
- Adding a package or paid service to "solve" security without review.
- Claiming something is "secure" without checking it.

## Working with other skills
- `backend-developer`: you review every route handler/service touching personal data or auth.
- `database-architect`: you review sensitive columns, retention, and access rules.
- `lead-management`/`crm-specialist`: you approve consent, export and permission designs.
- `hostinger-deployment`: you confirm production env variables, HTTPS, headers and backups.
- `qa-tester`: provide abuse cases (unauthorised access, injection attempts, oversized input) for testing.
