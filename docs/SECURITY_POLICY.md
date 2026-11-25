# Security and Privacy Policy — College Today

> Internal planning policy for developers (Claude Code and humans). It is **not** the public privacy policy and **not legal advice**.
> A qualified lawyer should review the public Privacy Policy and Terms before launch.

## 1. What we protect

Student identity and contact data, marks and education details, uploaded documents (marksheets, ID), consent records, commission and
agreement data, staff accounts, and secrets (database URL, auth secret, API keys).

## 2. Secrets

- Only in environment variables. `.env` is git-ignored; `.env.example` holds placeholders only.
- Never print, log, commit, screenshot or paste secrets. Never ask the owner to paste secrets into chat.
- If a secret is exposed: tell the owner, rotate it immediately, remove it from history with approval.
- Production secrets live in Hostinger hPanel.

## 3. Authentication (when built)

Maintained, well-known approach; passwords hashed with argon2id or bcrypt; secure httpOnly sameSite cookies; session expiry;
login rate limiting and backoff; generic login errors; password reset via expiring single-use tokens; optional 2-step verification for `ADMIN`.

## 4. Authorisation

Roles: `ADMIN`, `COUNSELLOR`, `STUDENT`. Every protected route and service checks the session, the role **and** ownership on the server.
Students see only their own data. Counsellors see assigned leads/students. Exports and bulk actions are `ADMIN`-only and audit-logged.
Hiding a button is never security.

## 5. Input and output

Validate everything on the server (type, length, format; reject unknown fields). Parametrised queries only (Prisma). No `dangerouslySetInnerHTML`
with user data. Generic error messages to users; details stay in server logs without personal data.

## 6. Public endpoints and forms

Rate limiting, honeypot field, body-size limits, duplicate detection, no user enumeration. CSRF-safe design for cookie-authenticated mutations.

## 7. Consent and contact

Student contact (call, SMS, WhatsApp, email) requires recorded consent per channel: text shown, timestamp, source. Withdrawal is honoured immediately.
Marketing messages require explicit opt-in. Messaging providers are used only with approved templates and the owner's approval.

## 8. Student documents

Stored outside `public/`, never at guessable URLs. Access via authorised route with per-request checks (owner student, assigned counsellor, admin).
Allow-list file types, size limits, random server-side names. Not logged, not used in analytics. Deleted when retention ends or on valid request.

## 9. Personal data handling

Collect the minimum. No personal data in URLs, analytics events, logs or error reports. Retention periods defined with the owner. Support access,
correction and deletion requests. Follow the principles of India's Digital Personal Data Protection Act, 2023 (notice, consent, purpose limitation,
reasonable security, deletion) and confirm exact obligations with a lawyer.

## 10. Transport and headers

HTTPS only in production. Security headers configured and tested: Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, frame-ancestors/X-Frame-Options,
Permissions-Policy. Admin/student pages are `noindex` and not publicly cached.

## 11. Dependencies

Few, maintained, pinned. Review before adding. `npm audit` monthly; no `audit fix --force` without approval. No packages that run unknown install scripts.

## 12. Backups and recovery

Database backups before every migration and on a schedule; restore tested periodically; backups stored privately and never inside the web root.
Documented recovery steps in plain language.

## 13. Incident response

1. Contain (disable affected access/rotate secrets). 2. Assess what data was affected. 3. Tell the owner promptly in simple language.
4. Fix and verify. 5. Notify affected people/authorities if required (legal advice). 6. Record lessons learned.

## 14. Business-integrity controls

No invented college facts; DEMO and Sponsored labels; "partner" only with a signed agreement; commission "received" only with a recorded payment.
These are integrity controls that protect the owner legally and reputationally.

## 15. Review checklist (before every release)

- [ ] No secrets in code, logs or commits
- [ ] Auth + role + ownership on protected routes
- [ ] Validation, rate limits and spam control on public forms
- [ ] Documents private; consent checked before contact
- [ ] Dependencies reviewed; audit run
- [ ] Backup taken before migration
- [ ] Headers and HTTPS verified
