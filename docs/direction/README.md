# Direction (phase R0)

Status: **awaiting approval.** Everything here is sample content. Nothing is final until it is approved in the project thread.

## What is in this folder

- `taste-board/index.html`: the taste board (open it in a browser). Palette with measured contrast, the "on" rule, three typeface candidates with Persian sample content, and three hero compositions as drawn sketches. Fonts are in `taste-board/fonts/` with their licences.
- This file: decisions, findings, success measures.

## Concept in one paragraph

"Switched on": appliances come alive when used. The signature moment is a Living Kitchen hero where the appliances work. The colour firouzeh (turquoise) is used only where something is on or live. The base is graphite, cool enamel white and brushed steel. The full plan is `redesign-plan.md` in the project files folder.

## Findings from R0 that change the plan

1. **Bright firouzeh `#19B3A6` fails on enamel** (2.34:1). Rule: on light surfaces "on" is shown with deep firouzeh `#0B6E69` (5.46:1). Bright firouzeh is for graphite surfaces and glows only.
2. **Steel shade text on a brushed steel surface fails** (3.56:1). Secondary text goes on enamel or white only.
3. **Morabba** (named in the plan) could not be obtained from a trusted package source. Replaced by **Noto Kufi Arabic** as the squarish display candidate. Estedad and Noto Kufi Arabic are both SIL OFL and are on Fontsource.
4. The Persian digit zero is a dot, which makes large prices read as "ooo". Prices will be set in Vazirmatn with tabular figures, not in the display face.

## Typeface candidates (see the board)

| | Role | Licence | Notes |
| --- | --- | --- | --- |
| Estedad (variable) | Display (recommended) | OFL | Warm, wide weight range, good at small display sizes |
| Noto Kufi Arabic (variable) | Display alternative | OFL | Squarer, more "panel", heavy and wide in long names |
| Vazirmatn (variable) | Text, prices, UI | OFL | Already self-hosted in the repo |

## Hero compositions

A. The Living Kitchen (recommended) · B. The first flame (macro) · C. The finish wall.

## Success measures (R0.6)

Business (measured after launch, baseline set in the first two weeks):
- Request-for-quote submissions per 100 product-page visits.
- Phone and WhatsApp taps per 100 visits.
- Product-page to quote-form conversion.
- Share of visits that use a tool (fit checker, MDF estimator).
- Returning-visitor rate after 30 days.

Technical gates (enforced in CI from phase R2, see the plan, section 5):
- Lighthouse mobile: Performance 90+ (target 95), Accessibility 98+ (target 100), Best Practices 95+, SEO 98+.
- LCP 2.5 s or less (target 2.0 s), INP 200 ms or less, CLS 0.05 or less, TBT 200 ms or less.
- Home JavaScript 120 KB or less, CSS 35 KB or less, fonts 140 KB or less, zero third-party requests.
- axe and Pa11y: zero violations.

## Reference lessons

Miele, Bosch Home, SMEG, Bang & Olufsen, Apple product pages, IKEA Kitchen planner, Digikala, Linear and Stripe. Each has a "learn from" and a "do not copy" note in the taste board. These came from general knowledge; they should be opened and judged directly.

## Open decisions (R0.1 to R0.3)

- [ ] Concept and palette approved.
- [ ] Hero composition chosen (A, B or C).
- [ ] Display font chosen (Estedad or Noto Kufi Arabic).
- [ ] Real shop name and logo (deferred is fine; placeholder stays).
- [ ] Real finish list from the client (deferred is fine; sample finishes in use).
