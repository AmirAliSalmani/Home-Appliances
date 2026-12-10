# Roadmap: from the current foundation to the finished site

This is the working plan for building the store's website. It builds on the agreed decisions: a custom Next.js
build, Persian only, nationwide delivery by the shop itself, no budget for phase 1, and online payment later.

How to read it:

- Every step has an ID (for example `2.4`). Reference these in commits and conversations.
- `[x]` is done, `[ ]` is open.
- **Who**: `C` = Claude builds it, `A` = Atsushi decides or supplies something, `K` = the client (shop owner) supplies something.
- **Size**: `S` = a small task, `M` = about a day of focused work, `L` = several days. These are relative, not calendar promises.
- A phase is finished only when its **exit check** passes.

## Progress log

- **Built so far in phase 1:** motion tokens and reduced-motion handling, scroll reveals, press feedback, the self-drawing hero with category hotspots, drawn sample product illustrations (clearly labelled as samples), the "will it fit?" checker for sinks and ovens, the request list (quote basket) with API support, product compare, live search suggestions, a sticky mobile buy bar, and new home sections (how ordering works, about, FAQ).
- **Sample data in use** (replace with the client's data): shop name, tagline, phone, address, hours, products, photos, the about text, FAQ answers and policy text. Each is marked `TODO(client)` in the code or documented in `docs/content-todo.md`.
- **Next up:** the rest of 1B (component library and a `/design` page), 1C (gallery with real photos, home carousel, mobile filter drawer), the MDF estimator (1D.4) and the importer (1E).

---

## 0. Principles that apply to every step

### 0.1 Design direction

The site should feel like a measured, drawn-to-scale workshop catalog from a shop with 20 years of trade, not a
generic template. The idea is already in the foundation: limestone paper, ink lines, one copper accent, blueprint
blue for emphasis, and dimension marks everywhere, because customers measure before they buy.

Things we will not do: purple or neon gradients, glass blobs, stock photos of smiling people, floating 3D shapes,
animation that exists only to show off, emoji as icons, and text on busy images.

Things that make it distinctive and true to this shop:

- Real photography of the actual store, stock and team (see phase 1A).
- The "drawn to scale" language: dimension lines, grid paper, line icons that draw themselves.
- Tools that help with the real problem of heavy goods: "will it fit my cabinet?" and "how many sheets do I need?".

### 0.2 Motion rules

Animation here has a job: guide attention, show state change, or make measuring feel tangible. Rules:

1. Animate only `transform` and `opacity` (and SVG stroke offset). Never animate layout properties.
2. Durations: 120 to 200 ms for feedback, 250 to 400 ms for reveals, 600 to 900 ms at most for the single hero drawing.
3. One easing family for the whole site, defined as tokens (`--ease-out`, `--ease-in-out`), no ad-hoc curves.
4. Content is never hidden behind an animation: if scripting or motion fails, everything is visible and usable.
5. `prefers-reduced-motion: reduce` turns all decorative motion off (state changes become instant or simple fades).
6. Respect low-end devices: no continuous animation loops, nothing running off screen, no scroll-jacking, no autoplay video with sound.
7. Prefer CSS and the browser's own features (scroll-driven animations, view transitions) as progressive enhancement. Each of these is only an enhancement: unsupported browsers get the plain version. Check real browser support when implementing.
8. Any JavaScript animation library is loaded only on the pages that need it, self-hosted, and counted in the budget below.

### 0.3 Budgets (measured, not assumed)

| Metric | Target |
| --- | --- |
| Largest Contentful Paint on a mid-range Android over slow mobile data | under 2.5 s |
| Interaction to Next Paint | under 200 ms |
| Layout shift | under 0.1 |
| JavaScript sent on a product or listing page (compressed) | aim for about 120 KB or less; revisit once measured |
| Third-party requests on page load | zero |
| Images | modern format, sized to display, hero image never lazy loaded |

### 0.4 Quality bar for any task

A task is done when it: passes lint, types and tests; works at 360, 768 and 1366 px; works with keyboard only;
has sensible screen-reader text; respects reduced motion; keeps the budgets above; and is documented if it adds a
decision or a convention.

### 0.5 Accessibility and Persian typography

Contrast at least WCAG AA, visible focus, touch targets about 44 px, form errors announced, proper `lang` and `dir`,
correct half-space (ZWNJ) in copy, Persian digits for display and ASCII digits in inputs and URLs.

---

## Phase 0: Foundation (done)

- [x] 0.1 Plan agreed: custom build, phase 1 catalog without payment.
- [x] 0.2 Next.js app, TypeScript strict, ESLint, Vitest, CI workflow.
- [x] 0.3 Self-hosted Vazirmatn font, zero third-party requests.
- [x] 0.4 Typed catalog layer with a swappable data source and sample data.
- [x] 0.5 Persian text utilities and Persian-aware search, unit tested.
- [x] 0.6 Pages: home, products, categories, product, search, contact, policies, 404.
- [x] 0.7 SEO basics: metadata, canonical links, structured data, sitemap, robots, demo-mode guards.
- [x] 0.8 Inquiry form and API with validation, honeypot and rate limit.
- [x] 0.9 First visual system: tokens, hero line drawing, category tiles, dimension diagram, responsive layout.

**Exit check:** passed (build, lint, types, 25 tests, visual check on desktop and mobile).

---

## Phase 1A: Content and data from the client

Nothing here is code, but everything after depends on it. Start now, in parallel with design work.

| ID | Step | Who | Size |
| --- | --- | --- | --- |
| 1A.1 | Collect real store name, tagline, phone numbers, messaging handles, address, opening hours | A, K | S |
| 1A.2 | Get the exact store location (pin) for Neshan, Balad and Google Maps links | K | S |
| 1A.3 | Get the product spreadsheet (columns in `docs/catalog-import.md`) | K | M |
| 1A.4 | Agree the real category tree: top-level groups and sub-categories (for example hardware splits into hinges, drawer slides, handles, legs, hangers; sinks into single, double, undermount) | A, K, C | M |
| 1A.5 | Agree naming rules (Persian product names, unit style, how to write sizes) so the catalog is consistent | C, A | S |
| 1A.6 | Write the photo guide: white-background main shot, scale shot, close-up, installed shot, same crop for the whole catalog | C | S |
| 1A.7 | Photograph or collect product photos, starting with the top 30 to 50 best sellers | K | L |
| 1A.8 | Photograph the shop itself: exterior, interior, staff at work, delivery vehicle, a few finished kitchens if the shop has them | K | M |
| 1A.9 | Collect trust material: years in business, notable projects or customers, brands carried, any certificates | K | S |
| 1A.10 | Decide shipping facts to publish: coverage, how price is quoted, typical timings, who unloads, damage on delivery | A, K | S |
| 1A.11 | Decide installation: does the shop install, recommend installers, or neither | K | S |
| 1A.12 | Domain: pick a Persian-friendly `.ir` or `.com` name, who owns it, where it is registered | A, K | S |

**Exit check:** real store details, a category tree, and the first 30 to 50 products with photos are in hand.

---

## Phase 1B: Design system v2 and motion foundation

Goal: turn the current visual start into a complete, consistent, beautiful system, and add the motion layer.

### Identity and tokens

- [ ] 1B.1 (A, C, S) Confirm the visual direction with Atsushi: review the current look and note likes and dislikes.
- [ ] 1B.2 (C, M) Logo wordmark for the shop name in Persian calligraphic-modern style, plus a small mark. Placeholder until the real name is known.
- [ ] 1B.3 (C, S) Finalise palette with contrast checks for text, buttons, badges and states, including a hover and pressed state for each.
- [ ] 1B.4 (C, S) Type scale and rhythm: headings, body, captions, numerals, price style. Check long product names wrap well.
- [ ] 1B.5 (C, M) Icon set: consistent 2 px line icons for categories, features (weight, size, warranty, installation, delivery, phone), and UI.
- [ ] 1B.6 (C, S) Spacing, radius and border tokens written down in one place.
- [x] 1B.7 (C, S) Motion tokens: durations, easings, distances; one file, used everywhere.

### Component library

- [ ] 1B.8 (C, M) Buttons: primary, ghost, text, icon, loading, disabled, with press feedback.
- [ ] 1B.9 (C, M) Form controls: input, textarea, select, checkbox, radio, range slider, number stepper, with error and success states.
- [ ] 1B.10 (C, M) Cards: product, category, article, trust badge. Hover, focus and skeleton states.
- [ ] 1B.11 (C, M) Navigation: header that shrinks on scroll, mega menu for categories on desktop, full-screen menu on mobile, sticky mobile action bar (call, request quote).
- [ ] 1B.12 (C, S) Feedback: toast, inline notice, empty state, skeleton loaders, animated check mark for success.
- [ ] 1B.13 (C, S) Overlay patterns: dialog, drawer, popover. Focus trap, escape to close, scroll lock.
- [ ] 1B.14 (C, M) A private `/design` page (not linked, `noindex`) showing every component and state, used for review and visual regression.

### Motion layer (all progressive enhancement)

- [x] 1B.15 (C, M) Global reduced-motion handling and a single helper so no component forgets it.
- [x] 1B.16 (C, M) Scroll reveal for sections and card grids using CSS scroll-driven animations, with a no-motion fallback. Staggered, subtle (small upward move plus fade).
- [ ] 1B.17 (C, M) Page transitions with the browser's view-transition feature where available (shared element for product image from card to product page). Plain navigation elsewhere.
- [x] 1B.18 (C, S) Button and link feedback: press scale, underline draw, arrow nudge.
- [x] 1B.19 (C, M) Line-drawing utility: SVG stroke drawing on enter or hover, reusable for icons, hero and dimension lines.
- [ ] 1B.20 (C, S) Sticky header behaviour: compact on scroll down, returns on scroll up. _(partly done: a soft shadow under the header appears on scroll; compact-on-scroll not built)_
- [ ] 1B.21 (C, S) Check no animation causes layout shift or long tasks (performance trace on a throttled run).

**Exit check:** `/design` page covers all components; contrast, keyboard and reduced-motion checks pass; motion adds no layout shift.

---

## Phase 1C: Page-by-page polish

Each page gets design, copy, states, and interaction. Order is by importance to sales.

### Product page (most important)

- [ ] 1C.1 (C, L) Gallery: swipe on mobile, thumbnails on desktop, zoom on tap or hover, keyboard navigation, loads the first image eagerly and the rest lazily. _(not started: gallery needs real photos; drawn sample illustrations are in place)_
- [ ] 1C.2 (C, M) Sticky buy box on desktop; sticky bottom bar on mobile with price and "request quote" and "call". _(partly done: sticky bottom bar on mobile is built; sticky desktop buy box is not)_
- [ ] 1C.3 (C, M) Interactive dimension diagram: hover or tap a dimension to highlight it; shows front, side and top views for bulky goods.
- [x] 1C.4 (C, L) "Will it fit?" checker: the customer types their cabinet width, depth and height (or opening size); the diagram overlays a cabinet and animates to show fit, a tight fit, or too big, with the numbers.
- [ ] 1C.5 (C, M) Spec table with grouped sections, copy-code button for the SKU, print-friendly layout.
- [ ] 1C.6 (C, S) Delivery and installation notes block, written from phase 1A answers.
- [ ] 1C.7 (C, S) "Often bought together" (for example sink with faucet; hood with cooktop), set manually by the shop in the data.
- [ ] 1C.8 (C, S) Out-of-stock behaviour: keep the page, show alternatives, offer a "tell me when available" request.
- [ ] 1C.9 (C, S) Share button (copy link, send via Telegram, Bale, WhatsApp).

### Home page

- [x] 1C.10 (C, L) Hero: the kitchen elevation draws itself once on load (about 1 second), dimension lines follow; hotspots on the hood, sink, cooktop and cabinets link to categories. Static version for reduced motion.
- [ ] 1C.11 (C, M) Category section with line icons that draw on hover and a fill sweep.
- [ ] 1C.12 (C, M) Trust strip with real facts only: years in business, brands, delivery coverage.
- [ ] 1C.13 (C, M) "Our story" section with real photos of the shop and team. _(placeholder section with sample photo frames; needs the real story and photos)_
- [ ] 1C.14 (C, M) Featured products carousel with swipe, arrows and keyboard support, no autoplay.
- [ ] 1C.15 (C, S) "Visit the shop" block with address, hours, map links.

### Listing and search

- [ ] 1C.16 (C, M) Filters that apply instantly without a full reload, with animated re-ordering of cards; still work as plain links without JavaScript.
- [ ] 1C.17 (C, M) Category-specific filters: sinks (size, bowls, mounting, material), hoods (width, type, suction), ovens (capacity, type), cooktops (burners, surface), faucets (type, finish), hardware (type, size, load), MDF (thickness, finish, size).
- [x] 1C.18 (C, M) Live search suggestions with keyboard navigation, grouped by category and product, using the Persian-aware search.
- [ ] 1C.19 (C, S) Active-filter chips, clear all, result count that updates politely for screen readers.
- [ ] 1C.20 (C, S) Mobile filter drawer.

### Contact, policies, errors

- [ ] 1C.21 (C, M) Contact page: map links, hours with an "open now" indicator, one-tap call, quote form with success animation.
- [ ] 1C.22 (C, S) Policy pages with real wording and a readable layout.
- [ ] 1C.23 (C, S) Friendly 404 and error pages with a search box and popular categories.

### Microcopy

- [ ] 1C.24 (A, C, M) Write and review all headings, buttons, hints and error messages in a consistent, warm, plain Persian voice. No marketing exaggeration.

**Exit check:** every page has all states (loading, empty, error, out of stock), a mobile layout, and passes the quality bar in section 0.4.

---

## Phase 1D: Interactive tools that earn trust and sales

These are the features that make this site different from a plain catalog, and they work without payment.

- [x] 1D.1 (C, L) **Request list (quote basket):** the customer adds products to a list from any page; the list is saved in the browser; one form sends the whole list to the shop as a single inquiry. Animated add-to-list feedback and a header counter.
- [x] 1D.2 (C, M) Extend the inquiry API and storage to accept a list of items with quantities and validate it. Add tests.
- [x] 1D.3 (C, M) **Compare:** pick up to three products in a category and see a side-by-side table that highlights differences. Sticky first column on mobile.
- [ ] 1D.4 (C, L) **MDF and sheet estimator:** the customer enters the cabinet run (or pieces and sizes) and gets an approximate number of sheets with a waste factor, clearly labelled as an estimate to confirm with the shop.
- [ ] 1D.5 (C, M) **Hood and cooktop helper:** pick the cooktop width and the kitchen size to get a suitable hood width and suction range, with the reasoning shown. Content must be reviewed by the shop.
- [ ] 1D.6 (C, S) "Call me back" quick form with a time-of-day choice.
- [ ] 1D.7 (C, M) Recently viewed products.
- [ ] 1D.8 (C, S) Saved products ("favourites") stored in the browser.
- [ ] 1D.9 (C, M) Notification for inquiries to the shop: send an SMS or messenger message, not only a file. Needs a provider choice (see phase 1H).

**Exit check:** each tool has tests for its logic, works with keyboard only, and does not break the page when scripting is off.

---

## Phase 1E: Real data pipeline and images

- [ ] 1E.1 (C, M) Spreadsheet importer: reads the client's file, validates every row, and writes the typed catalog. It reports problems (duplicate SKU, missing weight on heavy items, unknown category, bad price) instead of importing silently.
- [ ] 1E.2 (C, S) Import tests with intentionally broken sample files.
- [ ] 1E.3 (C, M) Image pipeline: take originals, produce responsive sizes in a modern format, generate blur or colour placeholders, check minimum resolution, and name files by SKU.
- [ ] 1E.4 (C, S) Fallback for products without photos so the grid never looks broken.
- [ ] 1E.5 (A, M) Decide how staff will update data after launch. Options, simplest first: (a) edit the spreadsheet and send it to us; (b) a protected upload page that runs the same importer; (c) a full admin panel (phase 2). Recommend (b) first.
- [ ] 1E.6 (C, M) If (b): protected upload page, preview of changes (added, changed, removed), apply button, backup of the previous version.
- [ ] 1E.7 (C, M) Decide storage when the catalog grows: files are fine for a few hundred products; move to a database when staff edit often or counts reach the thousands. Write the decision down.
- [ ] 1E.8 (C, S) Slug policy: stable URLs, redirects when a product is renamed, 410 for discontinued items with no replacement.

**Exit check:** the client's real spreadsheet imports cleanly, and a sample of 20 products is reviewed on screen with the owner.

---

## Phase 1F: SEO and local discovery

- [ ] 1F.1 (C, M) Keyword research for Persian queries by category (for example product type plus size plus city), using what the shop actually sells.
- [ ] 1F.2 (C, M) Title and description patterns per page type, unique per product, no duplicates.
- [ ] 1F.3 (C, M) Category pages with useful buying guidance (how to choose a sink, a hood, hinges) written for people, not for robots.
- [ ] 1F.4 (C, L) Buying-guide articles: five to ten practical pieces (sizing a hood, sink materials, MDF finishes, hinge types and loads, how to measure a cabinet).
- [ ] 1F.5 (C, S) Structured data review: product, offer when a price exists, breadcrumb, store, FAQ where real FAQs exist.
- [ ] 1F.6 (C, S) Internal linking: related products, "often bought together", links from guides to products.
- [ ] 1F.7 (C, S) Image alt text rules and checks.
- [ ] 1F.8 (A, K, S) Register the shop with the same name, address and phone on Neshan, Balad, Waze and Google Maps. Ask existing customers for reviews.
- [ ] 1F.9 (C, S) Submit the sitemap in Search Console and Bing Webmaster tools; check coverage after launch.
- [ ] 1F.10 (C, S) Check no sample data is indexable at launch and `DEMO_MODE=false` only after approval.

**Exit check:** structured data validates, pages render fully for crawlers, titles and descriptions are unique.

---

## Phase 1G: Performance, accessibility and quality assurance

- [ ] 1G.1 (C, M) Automated performance checks in CI against the budgets in section 0.3.
- [ ] 1G.2 (C, M) End-to-end tests (browser automation) for the critical journeys: browse to product, search, filter, add to list, send inquiry.
- [ ] 1G.3 (C, M) Accessibility audit: automated scan plus a manual keyboard and screen-reader pass on every page type.
- [ ] 1G.4 (C, M) Test on real or emulated low-end Android devices and on a throttled connection that resembles Iranian mobile data.
- [ ] 1G.5 (C, S) Cross-browser pass: Chrome, Safari, Samsung Internet, Firefox, and an older Android WebView.
- [ ] 1G.6 (C, S) RTL review: icon direction, arrows, numbers inside Persian text, mixed Latin and Persian lines.
- [ ] 1G.7 (C, S) Persian typography review: line height, half-spaces, long compound words, price formatting.
- [ ] 1G.8 (C, M) Reduced-motion and no-JavaScript pass on every page.
- [ ] 1G.9 (C, S) Security review: headers, input handling, rate limits, no secrets in the repo, dependency audit.
- [ ] 1G.10 (C, S) Content review with the owner: prices, names, sizes of a sample.

**Exit check:** budgets met, no critical accessibility issues, all critical journeys pass.

---

## Phase 1H: Hosting, operations and launch

- [ ] 1H.1 (A, K, M) Choose an Iranian hosting provider (VPS with Node support), a plan and who pays. Confirm outbound access for the services we use.
- [ ] 1H.2 (C, M) Server setup: Node runtime, process manager, reverse proxy, HTTPS certificate with auto renewal, firewall, non-root user.
- [ ] 1H.3 (C, M) Deployment procedure: build, upload, switch, rollback. Written as a short runbook, ideally one command.
- [ ] 1H.4 (C, S) Environment settings documented and stored safely, not in the repo.
- [ ] 1H.5 (C, S) Backups of inquiries and data, a restore test.
- [ ] 1H.6 (C, S) Logging and uptime monitoring with an alert to the owner or Atsushi.
- [ ] 1H.7 (C, M) Choose and integrate an Iranian SMS provider for inquiry notifications and callbacks. Verify price and API terms first.
- [ ] 1H.8 (C, S) Analytics: self-hosted option that works from Iran, plus Search Console. Verify it works for the owner.
- [ ] 1H.9 (A, K, S) Point the domain, set up email for the shop if needed.
- [ ] 1H.10 (C, S) Staging copy for the owner to review before going live.
- [ ] 1H.11 (A, K, M) Final review with the owner using the launch checklist in the README.
- [ ] 1H.12 (C, S) Switch off demo mode, publish, submit the sitemap.
- [ ] 1H.13 (C, S) First-week watch: errors, inquiry flow, speed, broken links; fix quickly.

**Exit check:** the live site passes every check in this document from a phone on a typical Iranian connection, and the owner receives a test inquiry.

---

## Phase 2: Online commerce (after the site earns money)

Do not start until phase 1 is live and the owner confirms the budget.

| ID | Step | Who | Size |
| --- | --- | --- | --- |
| 2.1 | Verify current eNamad rules, fee and required documents with the bank or payment provider | A, K | S |
| 2.2 | Business paperwork: virtual business licence, domain in the owner's or company's name, tax code | K | M |
| 2.3 | Apply for eNamad; add the trust badge once issued | K, C | M |
| 2.4 | Choose a payment provider; compare fees, settlement time, support, plugin or API quality | A, K | M |
| 2.5 | Cart: add, remove, quantity, stock check, saved between visits, animated mini-cart | C | L |
| 2.6 | Checkout: address with province and city lists, delivery method, order summary, payment redirect and return handling | C | L |
| 2.7 | Freight pricing: by destination and weight or volume; quote-only for very large orders | A, K, C | M |
| 2.8 | Orders: database, statuses, history for the customer, SMS on each change | C | L |
| 2.9 | Admin panel: products, prices, stock, orders, inquiries, with roles | C | L |
| 2.10 | Installments: choose providers, compare merchant fee against margin, show instalment amounts on product pages, limit by category or minimum amount | A, K, C | M |
| 2.11 | Invoices and tax records as required by law | K, C | M |
| 2.12 | Sync stock and prices with the shop's accounting software if it has an API | K, C | L |
| 2.13 | Price-comparison feed (Torob) and other marketplaces | C | M |
| 2.14 | Return and refund workflow matching the seven-working-day withdrawal right; lawyer-reviewed wording | K, C | M |
| 2.15 | Security: payment callback verification, order tampering tests, backups | C | M |
| 2.16 | Soft launch to a few customers, then open to all | A, K | S |

**Exit check:** a test purchase goes from cart to paid order to delivered status, with SMS at each step, a refund works, and the accounting numbers match.

---

## Phase 3: Growth

- [ ] 3.1 Customer reviews with photos and a reply feature.
- [ ] 3.2 Contractor and cabinet-maker accounts with special price tiers and repeat-order shortcuts.
- [ ] 3.3 Project galleries: finished kitchens that use products from the shop, linked to the products.
- [ ] 3.4 Abandoned cart and restock SMS.
- [ ] 3.5 Messenger channels (Telegram, Bale, WhatsApp) for quick questions with a prefilled product message.
- [ ] 3.6 Re-connect social media (Instagram when the shop is ready) with the site as the base and links to products.
- [ ] 3.7 Offline-friendly installable web app experience.
- [ ] 3.8 Seasonal campaigns and bundles (for example a full kitchen package).
- [ ] 3.9 Monthly review of search queries with no results, top pages and drop-off points; adjust catalog and content.

---

## Dependencies at a glance

```
1A content ──┬─> 1E data pipeline ──> 1F SEO ──┐
             │                                  ├─> 1G QA ──> 1H launch ──> 2 commerce ──> 3 growth
1B design/motion ──> 1C pages ──> 1D tools ────┘
```

1A, 1B and 1E can start at the same time. Phase 1C and 1D need the design system from 1B. Phase 1F needs real
products from 1E. Nothing launches before 1G and 1H pass.

## What we need from people, in order

1. Atsushi: confirm the visual direction (1B.1) and the shipping and installation facts if known (1A.10, 1A.11).
2. The shop owner: the product spreadsheet (1A.3), store details (1A.1, 1A.2), photos of the shop (1A.8), and the first product photos (1A.7).
3. Atsushi and the owner: category tree (1A.4), hosting choice (1H.1), domain (1A.12).
4. A lawyer or accountant, before phase 2: eNamad, tax and returns wording.

## Risks and how we handle them

| Risk | Handling |
| --- | --- |
| Product data arrives late or messy | The importer reports every problem; the site launches with the best 100 products first and grows. |
| No product photos | Photo guide (1A.6), a drawn placeholder, and starting with best sellers; real shop photos carry the brand early. |
| Animations slow older phones | Budgets and checks in 1B.21 and 1G.4; motion is progressive and off for reduced motion. |
| Rules about payment and eNamad change | Everything in phase 2 starts with verification (2.1), nothing is built on assumption. |
| Hosting access problems from Iran | Choose a local provider (1H.1); no dependence on foreign services at runtime. |
| Scope growth | New ideas go into phase 3 unless they are needed for launch. |

## Open questions

- Shop name and logo: does the shop already have one?
- Does the owner prefer instant price display for everything, or "call for price" on volatile items?
- Is there a staff member who can photograph products if given the guide?
- Which messenger does the owner actually use most for customers?

- Brand identity pass: "Steel and Copper" palette, Lalezar display face, animated logo, favicon, `/brand` reference page, contrast tests (`src/lib/brand.test.ts`), restyled header, hero, categories, cards, footer. Docs: `docs/brand.md`. The store name "اندازه" is a working name until the client's real name arrives.
