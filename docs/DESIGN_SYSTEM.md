# Design System — College Today

> Planning/reference document. Tokens live in `src/app/globals.css` (`@theme`). Never hard-code hex values in components.

## 1. Principles

Premium, trustworthy, calm. Inspired by high-end international university and consulting sites, never copying any of them.
Honest trust signals only (clear sources, DEMO labels). Mobile first. Accessible by default.

## 2. Colour

| Role | Hex | Token | Use |
| --- | --- | --- | --- |
| Navy Blue | `#102B5C` | `navy-900` | Headings, dark sections, footer, primary buttons (secondary style) |
| Royal Blue | `#246BCE` | `navy-500` | Links, highlights, focus, icons |
| Orange | `#FF8A24` | `saffron-500` | **Main call to action**, small accents |
| Off-white | `#F5F8FC` | `navy-50` | Soft section backgrounds, input fills |
| Soft blue | `#DCE8F7` | `navy-100` | Alternate sections, borders, dividers |
| White | `#FFFFFF` | `white` | Cards, main background |

Rules: one orange primary button per view; **navy text on orange** (white on orange fails contrast); orange text only for large
or decorative use on dark backgrounds; no extra colours; gradients only subtle navy/blue washes.
Status colours (green/red) only for success/error states.

## 3. Typography

- Headings: **Manrope**, weight 800, tight tracking (`.font-display`).
- Body: **Plus Jakarta Sans**.
- Scale: h1 `text-4xl` to `text-7xl` (responsive), h2 `text-3xl` to `text-5xl`, body `16-18px`, small `12-14px`.
- Eyebrow labels: uppercase, wide tracking, small, with an orange dash.
- Line length <= ~75 characters; balanced headings (`text-balance`).

## 4. Spacing and layout

- Container `max-w-7xl`, gutters `px-4 sm:px-6 lg:px-8`.
- Sections `py-20 sm:py-28`; alternate white / `navy-50` / `navy-100` / navy for rhythm.
- Corner radius: cards `rounded-3xl`, inputs `rounded-xl`, buttons/pills `rounded-full`.
- Shadows: `shadow-card` (rest), `shadow-lift` (hover/elevated).

## 5. Components (existing)

`Button` (primary/secondary/outline/ghost/whatsapp), `Card`, `Badge`, `Field`/`inputClass`, `Section`, `SectionHeading`,
`PageHeader`, `Reveal` (scroll entrance), `CollegeCard`, `CourseCard`, `EnquiryForm`, `Navbar`, `Footer`, `Logo`,
`WhatsAppFloat`, `PortalShell` (admin/student).
Before creating a component: search existing ones; extend with a prop first.

### Milestone 1 components (all in `src/components/ui` unless noted)

| Group | Components |
| --- | --- |
| Feedback | `Alert` (info/success/warning/danger/demo), `DemoBadge`, `DemoNotice` (in `Demo.tsx`), `EmptyState`, `Skeleton`/`CardSkeleton` |
| Status | `Badge`, `StatusBadge` (colours come from one map in `src/lib/status.ts`; pass `demo` on demo screens) |
| Data display | `StatCard`, `DataTable` (sort + pagination, cards on phones), `Pagination`, `BarChart`/`DonutChart` (`Charts.tsx`), `Timeline`, `Stepper`, `Breadcrumbs` |
| Interaction | `Tabs` (arrow keys), `Accordion`, `Modal` (native dialog: Esc, focus return, backdrop click), `DropdownMenu` (keyboard operable) |
| Forms | `Field` (label/hint/error), `Controls.tsx`: `TextInput`, `SelectInput`, `TextArea`, `Checkbox`, `SearchInput` |
| Layout | `PortalShell` (`components/layout`: navy sidebar, mobile drawer, top bar, standing demo notice) |
| Page templates | `ContentPage`, `ListingPage`, `DetailPage`, `ToolPage` (`components/templates`) |

Added in Milestone 3: `AuthShell` (split-screen sign-in frame), `PortalPageHeader` (dashboard title row), `Toggle` (accessible switch), `ProgressBar`, `PasswordInput` (show/hide), and the student demo state in `components/student/StudentDemoProvider.tsx` (in-memory only, resets on refresh).

Status colours (`success`, `warning`, `danger`) are for feedback only. Long text uses the `.prose-ct` class. Live reference: `/design-system` (noindex, internal).
Accessibility rules added in Milestone 5: orange **text** uses `saffron-700` (never `saffron-500/600` on light backgrounds); WhatsApp green is `#0f7a41` with white text; helper text is `navy-500` or darker; every page starts with the `SkipLink` and `main#main`; open mobile menus make the page behind them `inert` and return focus to their button on Escape; interactive controls aim for 44 px high; grids that hold forms or long text use `grid-cols-1` (not bare `grid`) so a long word cannot stretch the page sideways.

Built in Milestone 4 (`components/ads` and `components/admin/ads`): `SponsoredLabel`, `AdBanner` (hero / featured / inline, desktop and mobile pictures), `AdCarousel` (pause, reduced-motion, keyboard controls), `AdSlot` (the only place that decides what the public may see), `PlacementPreview`, `AdForm`. Also `NotificationFeed` (generic notifications list), `PriorityBadge`, and `Button` now accepts a `form` prop so a modal footer can submit its form.

## 6. Imagery

Real photography of Indian students and campuses; no cartoons. Photos come from a free-licence source today and should be
replaced with the owner's own photography. Images that suggest a specific college are labelled sample/DEMO. Use `next/image` with `sizes`.

## 7. Motion

Subtle: fade/slide-in ~600 ms, hover lifts, smooth transitions. Disabled with `prefers-reduced-motion`. Motion never hides essential content.

## 8. Responsive rules

Design at 360-390 px first; breakpoints `sm 640`, `md 768`, `lg 1024`, `xl 1280`. No horizontal scroll. Tap targets >= 44 px.
Tables become cards on mobile. Navigation collapses to a full-screen menu below `lg`.

## 9. Accessibility

Semantic landmarks; one `h1`; ordered headings; labels on all inputs; errors linked via `aria-describedby`; visible focus ring (orange);
contrast 4.5:1 for text; alt text; keyboard operable menus/accordions; reduced motion respected.

## 10. Content labelling

- **DEMO**: sample colleges, demo testimonials and any placeholder figures show a visible badge.
- **Sponsored**: any paid/promoted listing shows a clear "Sponsored" badge.
- **Source / verified date**: shown on college information.
- No guaranteed-admission language; no invented rankings, fees or placements.

## 11. Forms and dashboards

Forms: large inputs, uppercase micro-labels, inline errors, clear success state, consent line wherever contact is requested.
Dashboards: key numbers first, filters above tables, calm density, same tokens; expected versus received money always shown separately.
