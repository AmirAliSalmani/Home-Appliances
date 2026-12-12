# Quality gates

Every pull request runs these in CI (`.github/workflows/ci.yml`). A failing gate fails the build. Nothing here is advisory.

| Gate | Tool | Command | Threshold |
| --- | --- | --- | --- |
| Lint | ESLint | `npm run lint` | zero errors |
| CSS rules | Stylelint | `npm run lint:css` | logical properties only, no colour literals, `ds-` class prefix, no `!important` |
| Tokens in sync | `scripts/build-tokens.mjs --check` | `npm run tokens:check` | `src/styles/tokens.css` matches `docs/design-system/tokens.json` |
| Types | TypeScript strict | `npm run typecheck` | zero errors |
| Unit tests | Vitest | `npm test` | all pass. Includes: contrast of every colour pair, motion rules, vitals validation, CSS rule tests |
| Visual regression | Playwright | `npm run test:e2e` | 11 routes x 3 widths (360, 768, 1366), reduced motion on, at most 0.2 % changed pixels |
| Accessibility | axe-core (WCAG 2.2 A and AA plus best practice) | `npm run test:e2e` | zero violations on every route, mobile and desktop; accepted exceptions live in `e2e/a11y-known.ts` and only shrink |
| Runtime budgets | Playwright (real transfer sizes) | `npm run test:e2e` | JS 170 KB (190 KB on catalogue pages), CSS 35 KB, fonts 140 KB (165 KB until R3), third-party requests 0 |
| Lighthouse (mobile, simulated slow 4G, 4x CPU) | Lighthouse CI, median of 3 runs | `npm run lighthouse` | Performance 0.90, Accessibility 0.98, Best Practices 0.95, SEO 0.98, LCP 2.5 s, CLS 0.05, TBT 200 ms |

## Commands

```
npm run check            lint, css lint, types, unit tests (fast, run before every commit)
npm run build && npm run test:e2e            visual, axe, budgets against the production build
npm run test:e2e:update  accept new visual baselines after an intentional design change
npm run lighthouse       builds an indexable copy (DEMO_MODE=false, .next-lh) and runs Lighthouse
```

The Lighthouse build is separate because the demo build is `noindex` by design, which would fail the SEO audit.
Set `CHROME_PATH` to a Chromium binary if Lighthouse cannot find one.

## Visual baselines

Baselines live in `e2e/__screenshots__/` and were generated from the pre-redesign site, so that moving the code to the new architecture could be proved to change nothing (all 30 matched). From phase R3 on, a page that is intentionally redesigned gets its baselines updated in the same pull request, and reviewers look at the images.
Committed baselines are generated **by CI**, because a different machine renders text slightly differently (about 1 % of pixels in our first run). To refresh them, push a commit whose message contains `[update-baselines]`: the `update-baselines` job regenerates the images and uploads them as an artifact (`gh run download <id> -n visual-baselines`), which you copy into `e2e/__screenshots__` and commit.
For quick checks on your own machine use `E2E_SNAPSHOTS=local npm run test:e2e:update` once to record local baselines (git-ignored), then `E2E_SNAPSHOTS=local npm run test:e2e` to compare.

## Measured on the pre-redesign site (R2 baseline, local, simulated mobile)

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 0.99 | 1.00 | 1.00 | 1.00 | 0.9 s | 120 ms | 0 |
| Category | 1.00 | 1.00 | 1.00 | 1.00 | 0.8 s | 90 ms | 0 |
| Product | 1.00 | 1.00 | 1.00 | 1.00 | 0.8 s | 100 ms | 0 |
| Contact | 0.99 | 1.00 | 1.00 | 1.00 | 0.8 s | 110 ms | 0 |

First-load transfer (compressed): JavaScript 150 to 166 KB, CSS 8.6 KB, fonts 159.5 KB.

**What this tells us**
- The current site is already fast, so the redesign must not trade speed for looks: the gates stay where they are.
- **JavaScript floor:** the Next.js and React runtime alone is about 141 KB compressed (an empty route). The plan's first idea of 120 KB was not reachable, so the gate is the floor plus 30 KB (170 KB). Our own code, including the hero's interactive island, must fit in that 30 KB. Catalogue pages (category and product lists) get 190 KB: they also carry the image runtime, the filter controls and the saved-list state. The filter sheet is loaded only when opened.
- **TBT** on the home page is already 120 ms of the 200 ms gate. The hero animation has to stay compositor-only and lazy.
- **Fonts** are 159.5 KB now (two full font files). The new subset fonts total 83 KB; the temporary 165 KB allowance is removed in R3.

## Real-user monitoring

`components/features/vitals/WebVitals.tsx` reports LCP, INP, CLS, FCP and TTFB from real visitors to `/api/vitals` (our server, no third party, no cookies, no identifiers). Reports are appended to `var/vitals.jsonl`. Set `NEXT_PUBLIC_VITALS=off` to disable. A dashboard and alerts come in phase R12.
