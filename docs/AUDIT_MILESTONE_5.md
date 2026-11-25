# Milestone 5 Audit — Responsive Design, Interaction and Accessibility

> Record of what was checked, what was found, what was fixed, and what is still open.
> Method: an automated checker run in the browser over **89 pages** (42 public, 16 student, 31 admin, including the 404 page),
> plus hands-on keyboard tests with real key presses, plus visual review of key pages.
> No screen reader (NVDA, JAWS, VoiceOver) was available, so **real screen-reader testing is still open**.

## What the automated checker looks at (per page)

Horizontal overflow at 320, 375, 768, 1024, 1280 and 1440 px · page `lang` · exactly one `h1` and no skipped heading levels · one `main` landmark ·
labelled `nav` regions · images with `alt` · links, buttons and form controls with an accessible name · duplicate ids · broken `aria-controls` / `aria-labelledby` / `aria-describedby` ·
positive `tabindex` · tap-target size on phones · text colour contrast on solid backgrounds (4.5:1 normal text, 3:1 large text).

## Findings and fixes

| # | Finding | Fix |
| --- | --- | --- |
| 1 | Orange text (`saffron-600/700`) failed contrast on white and tinted backgrounds (3.1:1 and 3.99:1) | Orange text now uses a darker token (`saffron-700` = `#944505`, 5.4:1 or better on every tint); all small orange text moved to it |
| 2 | WhatsApp buttons: white text on bright green failed (1.98:1) | Darker green (`#0f7a41`, 5.4:1) on the button and the floating icon |
| 3 | Light-blue helper text and placeholders (`navy-400`) failed (about 3.4:1) | Moved to `navy-500` (5.2:1) |
| 4 | Footer column titles were `h3` with no `h2` above, so many pages skipped a heading level | Footer titles are `h2`; empty-state titles are `h2`; hidden `h2` headings added before card lists |
| 5 | Many small tap targets (footer links 18 px high, bell 36 px, icon buttons 32-36 px, chips, dots) | Footer links, bell, menu toggle, table menus, password eye, carousel buttons and dots, calendar buttons, tabs/filters and Kanban selects enlarged toward 44 px; switches get an invisible larger hit area |
| 6 | Mobile menu button pointed `aria-controls` at an element that did not exist while closed | `aria-controls` only set while the menu is open |
| 7 | **404 page header was white text on a white page** (logo and menu invisible) | The 404 page uses the solid header |
| 8 | **Button inside an article** (blog "Free counselling") lost its colours: the article link style overrode it | Article link style now applies only to plain links |
| 9 | No way to skip the menu with a keyboard | "Skip to main content" link, first thing in the tab order on every page; target gets focus |
| 10 | Mobile menus let keyboard focus wander into the page behind them | Page content behind an open menu is made inert; Escape closes the menu and returns focus to its button (public menu, student/admin menu, desktop dropdowns) |
| 11 | Decorative large numbers failed contrast | Marked as decorative (hidden from assistive technology) |
| 12 | Kanban page (found in Milestone 4) stretched the whole page sideways | Board now scrolls inside its own area |

## Keyboard tests with real key presses (all passed after fixes)

- Skip link: first Tab shows it; Enter moves focus into the page.
- Desktop header menu: Enter opens, Tab reaches the links, Escape closes and returns focus to the menu button.
- Dialogs: focus moves inside, Tab stays inside, Escape closes, focus returns to the button that opened it.
- Table action menus: Enter opens, arrow keys move, Escape closes and returns focus; choosing "Assign counsellor" opens its dialog with focus inside.
- Mobile public menu and mobile student/admin menu: focus stays inside while open, the page behind is locked, Escape closes.
- Earlier milestones: tabs (arrow keys, Home, End), accordions, switches, pagination, sortable tables, calendar, Kanban "Move to" menu.

## Results

- **Overflow:** all 89 pages checked at 320, 375, 768, 1024, 1280 and 1440 px. The run found three real problems, now fixed and re-checked clean: Contact page at 320 px (long phone/email line stretched the layout), ad edit form at 320 px (file-name rows), and the ad analytics donut chart at 1024 px (legend pushed past its card). Final result: no page scrolls sideways at any of the six widths.
- **Menu focus:** the student/admin mobile menu now returns focus to its button on Escape (re-tested on the final build).
- **Structure and labels at 1280 px and 375 px:** every page has one `h1`, one `main`, labelled controls, named buttons and links, no duplicate ids, no broken aria references.
- **Contrast:** no failures on solid backgrounds. The checker cannot measure text on photographs (header menu over the hero image, which is white on a dark navy overlay); those were reviewed by eye.

## Still open (honest list)

1. Real screen-reader testing (NVDA/JAWS/VoiceOver) has not been done.
2. Text on photographs and gradients (hero, banners) was checked by eye, not measured.
3. Focus ring visibility on every control was checked by code review of the shared styles, not by a screenshot of every control.
4. Real devices (an actual phone and tablet) have not been used; testing used browser emulation.
5. Performance (page speed, Core Web Vitals) is not part of this milestone.
6. Some secondary dense controls (carousel dots, table icon buttons) are 40-44 px high but narrower; they meet the WCAG 2.2 minimum of 24 px with spacing.
