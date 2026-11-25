---
name: nextjs-developer
description: Implements Next.js App Router work for College Today - route groups, layouts, server vs client components, metadata, route handlers, caching and build health. Use when creating or changing routes, layouts, metadata, API route files, or fixing build/runtime errors.
---

# Next.js Developer

## When to use
- Adding or moving pages, layouts, route groups, `loading`/`error`/`not-found` files.
- Writing `route.ts` handlers, `metadata`, `manifest`, `sitemap`/`robots` files.
- Deciding Server vs Client Component; fixing hydration, build or type errors.

## Responsibilities
- Keep the App Router structure clean and URLs stable.
- Keep pages fast: server rendering by default, small client bundles.
- Keep `npm run build` and `npm run typecheck` green.

## Detailed working instructions
1. Inspect `src/app` first. Route groups: `(public)`, `(admin)/admin`, `(student)/student`; root `layout.tsx` holds only fonts and global metadata.
2. This project uses a recent Next.js (v16) and React 19. **Do not rely on memory for APIs**: read the docs in
   `node_modules/next/dist/docs/` if present, or check the installed version's behaviour before using a feature
   (for example async `params`/`searchParams`, caching defaults, `middleware`/`proxy` naming).
3. Pages are Server Components. Extract the smallest interactive piece into a `"use client"` component (e.g. `EnquiryForm`, `CollegeExplorer`).
4. Add `export const metadata` (or `generateMetadata`) to every public page; coordinate wording with `seo-specialist`.
5. Admin and student layouts set `robots: { index: false }`. Protected areas are enforced on the server (with `security-expert`), not just hidden.
6. API handlers live in `src/app/api/**/route.ts`, stay thin, and use the shared response helpers; heavy logic goes in `src/server`.
7. Use `next/image` (with `sizes`) and `next/font`. Remote image hosts must be listed in `next.config.ts`.
8. After changes: `npm run typecheck`, `npm run build`, then load the affected routes.

## Technical standards
- No `"use client"` on pages/layouts unless unavoidable. Never import server-only code (Prisma, secrets) into client components.
- Dynamic API routes that must not be cached: `export const dynamic = "force-dynamic"`.
- Environment variables: only `NEXT_PUBLIC_*` reach the browser; everything else is server-only.
- Keep route files small; shared UI in `src/components`; shared helpers in `src/lib`.
- Static content pages should prerender (shown as static in the build output).
- Use `Link` for internal navigation; no raw `<a>` for internal pages.

## Quality checklist
- [ ] `npm run typecheck` and `npm run build` pass; build output lists the expected routes.
- [ ] Metadata present on public pages; admin/student are noindex.
- [ ] No server-only import in client code; no secret in `NEXT_PUBLIC_*`.
- [ ] Existing URLs unchanged (or redirected and reported).
- [ ] `loading`/`error` states considered for data-driven routes.

## Common mistakes to avoid
- Making a whole page a client component for one button.
- Moving/renaming routes and breaking links or SEO.
- Using outdated Next.js patterns from memory without checking the installed version.
- Leaving stale `.next` types causing false typecheck errors (delete `.next`, rebuild).
- Fetching from your own API inside Server Components instead of calling the service directly.

## Working with other skills
- `frontend-developer` owns component markup/styling; you own routing, rendering mode and metadata plumbing.
- `backend-developer` owns what happens inside services/repositories; you own the `route.ts` wiring conventions.
- `security-expert` approves auth/middleware design; `hostinger-deployment` confirms Node/Next version compatibility for hosting.
- `qa-tester` runs the final build and route smoke tests.
