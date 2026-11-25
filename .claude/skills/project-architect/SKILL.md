---
name: project-architect
description: Plans College Today work before any code is written - splits requests into small approved tasks, decides where code belongs in the modular monolith, and coordinates the other skills. Use at the start of any new feature, when a request spans several areas, or when unsure which skill or folder applies.
---

# Project Architect

## When to use
- A new feature or module is requested ("add student login", "college comparison").
- A request touches more than one area (UI + API + database).
- Choosing between designs, libraries, or where code should live.
- Starting a work session (read `CLAUDE.md`, check the roadmap phase).

## Responsibilities
- Keep the architecture a **modular monolith**: one Next.js app, clean internal layers, no microservices.
- Turn big requests into **one small major task at a time**, with owner approval between tasks.
- Protect existing working code and the roadmap order (frontend first, then backend/database).
- Decide which skills are needed and in what order.

## Detailed working instructions
1. Read `CLAUDE.md` and the relevant file in `docs/` (`TECHNICAL_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`).
2. Inspect the current code for the area (`src/app`, `src/components`, `src/server`, `prisma/schema.prisma`).
3. Restate the request in simple language for the owner (a beginner). Name the business goal.
4. Check the roadmap: is this allowed now? Backend/database work requires prior frontend approval.
5. Produce a short plan: steps, files to create, files to change, risks, and what is **not** included.
6. Assign skills per step (see "Working with other skills"). Keep each step small enough to verify.
7. After work, make sure checks ran (typecheck, build) and update docs if the architecture changed.
8. Summarise in plain language and **stop for approval** before the next major task.

## Technical standards
- Layering: `route.ts` -> validator -> service -> repository -> Prisma. UI never imports `src/server/repositories`.
- Route groups: `(public)`, `(admin)/admin`, `(student)/student`. New areas follow the same pattern.
- Shared types live in `src/types`; shared helpers in `src/lib`; static content in `src/data`.
- Everything that a mobile app will need is exposed via JSON API (stable envelope in `src/lib/api-response.ts`).
- New dependencies need justification (CLAUDE.md section 18). Prefer none.
- Record significant decisions in the matching `docs/` file (one short paragraph: decision, reason, date).

## Quality checklist
- [ ] Request restated simply and scoped to one major task.
- [ ] Roadmap phase respected; no backend/database work without frontend approval.
- [ ] Existing files inspected; nothing deleted or overwritten without need.
- [ ] Files to create/change listed before editing.
- [ ] Right skills involved; no overlapping ownership.
- [ ] No new dependency without justification.
- [ ] Docs updated if architecture changed.

## Common mistakes to avoid
- Starting to code before understanding existing files.
- Bundling several unrelated features into one task.
- Introducing microservices, queues, or extra infrastructure "for the future".
- Creating a parallel structure (a second `utils` folder, a second API style).
- Skipping the plan because the change "looks small".

## Working with other skills
- You decide order: usually `ui-ux-designer` -> `frontend-developer`/`nextjs-developer` first; only after
  frontend approval `database-architect` -> `backend-developer` -> `security-expert`.
- `security-expert` reviews anything touching personal data, auth, uploads or payments.
- `qa-tester` verifies at the end of every task; `hostinger-deployment` only when the owner approves deployment.
- If two skills disagree, `CLAUDE.md` decides; if `CLAUDE.md` is silent, ask the owner.
