# Advertisement and Sponsored Listing Module — UI Plan

> Planning document. **UI only.** No backend, database, payment gateway or real ad tracking in this phase.
> The module is built inside **Milestone 4 (Admin CRM UI)** and uses local DEMO data. Nothing here is built yet.

## 1. Purpose

Let colleges and education advertisers buy clearly labelled promotional placements on the public website, managed by staff in the admin CRM.
Advertising is a second revenue line next to counselling and admission commission, so it must never damage trust in the organic college information.

## 2. Non-negotiable business rules

1. Every paid placement shows a visible **Sponsored** or **Advertisement** label (text, not just colour, never hidden by the image).
2. **Paid placement never changes organic ordering.** Sponsored items sit in their own banner or a separate "Sponsored" block, never interleaved inside the sorted organic results and never styled as "Top ranked", "Best" or similar.
3. An advertisement must be **approved by an admin** before it can appear publicly. Draft, pending and rejected ads are never shown.
4. **Expired ads never appear** on the public site (end date passed, or status Expired/Paused). The public ad component filters by status and dates every time.
5. **Payment is never shown as received unless confirmed.** "Payment confirmed" requires a confirmation record (amount, date, reference). All figures in this UI phase are DEMO and every money status carries a "(Demo)" marker.
6. No invented claims in ad creative: no rankings, accreditation, placements, fees, admission dates or "guaranteed admission". Admin review checks this.
7. Advertisers' contact/student data is never shared by the ad system; clicks go to the advertiser's destination URL only.
8. Outbound links use `rel="sponsored noopener noreferrer"`.
9. Follow advertising-disclosure norms (for example ASCI guidelines) — confirm exact wording with a lawyer before launch.

## 3. Public placements (4)

| ID | Placement | Where | Max ads | Rotation |
| --- | --- | --- | --- | --- |
| P1 | Homepage Main Banner | Below the hero / top of the homepage | 5 | Carousel |
| P2 | Homepage Featured College Banner | Beside/within the "Featured colleges" area, in a labelled **Sponsored** block | 3 | Carousel or grid |
| P3 | College Listing / Search Results Banner | Above the results list and optionally one banner between result pages (never inside the organic sort) | 3 | Carousel |
| P4 | Course and Admission Pages Banner | Course details, UG/PG/Diploma, admission and exam pages | 3 | Carousel |

Each placement supports **multiple ads**, a **desktop** and a **mobile** image variant, and a sensible fallback when no approved ad exists (the slot renders nothing; no empty box).

Suggested creative sizes (to confirm with designers): desktop 1200 x 360, mobile 640 x 520 (smaller for P2/P4). Images are replaced by uploads later; the UI phase uses CSS/gradient or stock demo creatives labelled DEMO.

## 4. Public display behaviour

- **Rotation / carousel**: auto-advances every ~6 s; pauses on hover, focus and when the tab is hidden; **no auto-advance** when the visitor prefers reduced motion; previous/next buttons and dots are keyboard operable; slides are announced politely, not aggressively.
- **Clickable banner** to the destination URL (new tab, sponsored rel).
- **Label**: "Sponsored" chip in the top-left of every ad, plus an accessible name that starts with "Sponsored:".
- **Start/end dates**: shown where appropriate (for example "Sponsored until 31 Jan" on campaign-style ads); never as a fake urgency tactic.
- **Targeting UI**: ads may target Course (UG/PG/Diploma or a specific course), State and City. The demo `AdSlot` filters by the page context (for example the state in the listing filter). "No targeting" = show to everyone.
- **Responsive**: separate desktop and mobile creatives chosen with `<picture>`; layout never causes horizontal scroll or layout shift (reserved aspect ratio).
- **Empty/expired**: a slot with zero eligible ads renders nothing.

## 5. Reusable components (planned, no duplicates of existing ones)

New, small and shared by the public site and the admin preview:

| Component | Job |
| --- | --- |
| `SponsoredLabel` | The one standard "Sponsored"/"Advertisement" chip |
| `AdBanner` | One banner (variants: hero, featured, inline) with desktop/mobile image, headline, description, label, link |
| `AdCarousel` | Rotation, controls, pause logic, reduced-motion handling |
| `AdSlot` | Takes a placement id + page context, filters approved/in-date/targeted ads from demo data, renders `AdBanner`/`AdCarousel` or nothing |
| `PlacementPreview` | Admin: shows how an ad looks in each placement at desktop and mobile widths |
| `AdForm` | Admin: create/edit form with validation (shared by Create and Edit screens) |

Reused from Milestone 1 (do not rebuild): `DataTable`, `StatCard`, `BarChart`/`DonutChart`, `Tabs`, `Modal`, `Field`/`Controls`, `Badge`/`StatusBadge`, `Alert`, `DemoBadge`/`DemoNotice`, `EmptyState`, `Pagination`, `Breadcrumbs`, `PortalShell`.
Extend `statusMap` (in `src/lib/status.ts`) with ad approval, campaign and payment statuses instead of creating new badge components.

## 6. Admin CRM — "Advertisements" sidebar module (10 screens)

| # | Screen | Contents |
| --- | --- | --- |
| 1 | Advertisement Dashboard | Stat cards (total ads, active campaigns, impressions, clicks, CTR), campaign performance chart, ads awaiting approval, ads ending soon — all DEMO |
| 2 | All Advertisements | Searchable, filterable (placement, status, advertiser, package), sortable, paginated table with row actions |
| 3 | Create Advertisement | `AdForm` with live `PlacementPreview` |
| 4 | Edit Advertisement | Same form pre-filled; status changes need confirmation modal |
| 5 | Advertisement Details | Summary, creative previews (desktop/mobile), schedule, targeting, package/price, approval history (timeline), payment status, performance snapshot |
| 6 | Advertisement Placements | The 4 placements: description, max ads, rotation, size guide, enable/disable (demo), currently scheduled ads |
| 7 | Pricing Packages | Basic, Standard, Premium, Exclusive: **editable demo prices** and inclusions; edits live in local state only |
| 8 | Advertiser / College Accounts | Advertiser list and detail: contact, linked college, campaigns, agreement reference, payment summary (DEMO) |
| 9 | Payment Tracking UI | Per campaign: price, invoiced, **payment status** (Unpaid, Invoiced, Pending confirmation, Confirmed); "Confirmed" only appears with a demo reference and a "(Demo)" marker |
| 10 | Advertisement Analytics | Impressions, clicks, CTR, per-campaign performance, per-placement comparison, date filter, advertiser report view — **DEMO numbers only**, clearly labelled |

### Advertisement fields (Create / Edit form)

Advertisement name · College/Advertiser · Banner image · Desktop banner · Mobile banner · Headline · Description · Destination URL · Placement ·
Target course · Target state/city · Start date · End date · Package · Price · Payment status · Approval status · Lifecycle status (Active / Paused / Expired).

Validation rules (UI): name, advertiser, placement, headline, destination URL (valid https URL), start and end date (end after start), package required;
headline and description length limits; desktop and mobile banner required before submitting for approval; approval status can only be set by an admin role.
Lifecycle `Expired` is derived from the end date, not typed in freely.

### Approval workflow (UI states)

`Draft -> Pending approval -> Approved -> Active / Paused -> Expired`, with `Rejected` (reason required) as a side exit.
Only **Approved** ads whose dates include today and whose lifecycle is Active are eligible for the public site. The Details screen shows an audit-style timeline of changes.

## 7. Packages (all DEMO, editable)

| Package | Intended idea (demo) | Notes |
| --- | --- | --- |
| Basic | Single placement, short duration | Entry level |
| Standard | One or two placements, medium duration | |
| Premium | Multiple placements incl. homepage, longer duration | |
| Exclusive | Sole sponsor of a placement for a period | Exclusivity must still be labelled Sponsored |

Prices, durations and inclusions are **placeholders shown with a DEMO badge** and editable in the Pricing Packages screen (browser memory only; lost on refresh and clearly stated). No real prices are proposed here; the owner decides pricing.

## 8. Analytics (DEMO only)

Metrics: total advertisements, active campaigns, total impressions, total clicks, click-through rate (clicks ÷ impressions), campaign performance by ad/advertiser/placement.
All numbers come from local demo data, every chart carries a DEMO badge, and the page explains that real tracking is a later phase (and must respect privacy: aggregate counts only, no student data in ad analytics).

## 9. Advertiser reporting UI

A printable/shareable-looking campaign report page (per advertiser): campaign summary, schedule, placements, impressions, clicks, CTR, payment status. Clearly marked DEMO. No export or email is sent in this phase.

## 10. Accessibility

Carousel is operable by keyboard, pausable, respects reduced motion, and has labelled controls; banners have meaningful alt text; the Sponsored label meets contrast requirements; admin forms use the shared labelled controls with linked errors; tables become cards on phones.

## 11. SEO and trust

Sponsored links use `rel="sponsored"`; ads are not part of structured data for organic listings; sponsored college blocks are not indexed as editorial recommendations; no ranking language.

## 12. Future backend notes (not now)

Likely tables: `Advertiser`, `AdPackage`, `AdPlacement`, `AdCampaign`, `AdCreative`, `AdApprovalEvent`, `AdPayment`, `AdStatDaily` (aggregates). Connect to existing `College`, `Agreement` and `AuditLog` plans in `DATABASE_PLAN.md`.
Public ad delivery must filter on the **server** (approved + in date + targeted); the UI filter built now is for demonstration. Payments: record confirmation manually or via a future approved gateway — never infer "paid".

## 13. Milestone placement

| Step | When | What |
| --- | --- | --- |
| Planning | Now (this document) | Approved plan + checklist entries |
| Components | Milestone 4 (Admin CRM UI) | `SponsoredLabel`, `AdBanner`, `AdCarousel`, `AdSlot`, `PlacementPreview`, `AdForm` |
| Admin screens | Milestone 4 | The 10 screens above in the sidebar "Advertisements" group |
| Public integration | Milestone 4 (after the admin screens) | Place `AdSlot` for P1–P4 on Home, Colleges listing, Course/Admission pages |
| Audit | Milestone 5 | Responsive, keyboard and label/expiry rule checks |

## 14. Open questions for the owner

Are ads sold per week/month/campaign? Which placements may be exclusive? Who approves ads (owner only or a role)? Is a "Sponsored colleges" page wanted? Must advertisers receive a monthly report? Will advertisers be only colleges, or also coaching/loan/other education services?
