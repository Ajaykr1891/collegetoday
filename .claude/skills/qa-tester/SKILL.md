---
name: qa-tester
description: Verifies College Today changes before they are reported done - typecheck, production build, route smoke tests, responsive checks at mobile/tablet/desktop, form and API testing, accessibility basics and honest error reporting. Use after any significant change, before asking the owner for approval, and before any deployment.
---

# QA Tester

## When to use
- After every significant change (before saying "done").
- Before asking the owner to approve a task.
- Before any deployment (with `hostinger-deployment`).
- When something "stopped working" and needs diagnosis.

## Responsibilities
- Prove that changes work and nothing else broke; report facts, not hopes.
- Catch layout, accessibility, validation and data-integrity problems early.
- State clearly what was and was not tested.

## Detailed working instructions
1. **Static checks**: `npm run typecheck`, then `npm run build`. Both must pass. If typecheck shows errors from `.next/` after moving files, delete `.next` and rebuild before judging.
2. **Route smoke test**: start the app (`npm run dev` or `npm start` after build) and request every route, expecting 200 for pages and 404 for unknown paths: `/`, `/about`, `/colleges`, `/courses`, `/admission-process`, `/contact`, `/admin`, `/student`, `/api/health`.
3. **Responsive check** at 375, 768 and 1280+ px: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), nothing overlapping or cut off, tap targets usable, menu works.
4. **Forms**: submit empty (all errors show), invalid (specific errors), valid (success state), double-click (single submission), keyboard-only completion.
5. **Colleges explorer**: search, state filter, type filter, "Load more", empty result, very long names.
6. **API**: valid, invalid, wrong method, oversized body, missing/forged auth (when auth exists). Confirm envelope shape and status codes; confirm no stack traces.
7. **Accessibility basics**: headings in order, one `h1`, labels on inputs, alt text, visible focus, contrast spot-checks, reduced motion.
8. **Business-rule checks**: sample data labelled DEMO; no invented stats/rankings/partnerships; sponsored items labelled; no "guaranteed admission" wording; consent line present on contact forms.
9. **Console/network**: no errors or failed requests in the browser console.
10. **Regression**: previously working features (6 public pages, enquiry validation, college import) still work.
11. Report: what was tested, results, failures with exact error text, and what was **not** tested.

## Technical standards
- A test claim must correspond to a command actually run or a page actually viewed.
- Do not edit tests/code to hide failures. Do not skip failing checks.
- Use dummy test data only (clearly fake names/numbers); never real student data. Remove test records afterwards.
- When automated tests are introduced (with owner approval, once backend logic exists), prefer lightweight unit tests for services/validators and a few end-to-end checks for critical flows.

## Quality checklist
- [ ] Typecheck passes. Build passes.
- [ ] All routes respond as expected.
- [ ] 375/768/1280 px checked; no horizontal overflow.
- [ ] Forms and filters tested including empty and error states.
- [ ] API tested for valid, invalid and unauthorised cases.
- [ ] Accessibility basics and business-rule labels checked.
- [ ] No console errors.
- [ ] Report lists tested and untested items honestly.

## Common mistakes to avoid
- Saying "tested" after only reading code.
- Checking desktop only.
- Ignoring warnings or flaky behaviour.
- Leaving test data in the database or committing it.
- Treating a stale-cache error as a real bug (or the reverse) without confirming.

## Working with other skills
- Take the state list from `ui-ux-designer`; verify `frontend-developer` and `nextjs-developer` output.
- Take abuse cases from `security-expert`; verify `backend-developer` endpoints.
- Verify `database-architect` migrations/imports for integrity on a non-production database.
- Run the pre-deployment checklist with `hostinger-deployment`.
- Report results to `project-architect` so the owner gets one clear summary.
