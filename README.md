# Home Appliances: kitchen and building supplies store

A Persian (RTL) catalog and, later, online store for a 20-year-old physical shop that sells sinks, hoods,
ovens, cooktops, faucets, cabinet hardware and MDF sheets, shipped nationwide by the shop itself.

**Status: phase 1 (catalog site).** No online payment yet. All product data in the repo is **sample data**;
the site runs in demo mode (visible banner, `noindex`, robots blocks crawlers) until real data is loaded.

## Stack

- Next.js (App Router) and React, TypeScript in strict mode
- Plain CSS with design tokens (`src/app/globals.css`), logical properties for RTL
- Self-hosted Vazirmatn font (SIL OFL), no third-party requests on page load
- Vitest for unit tests, ESLint for linting
- Runs as a plain Node server (`output: "standalone"`), so it can be hosted on any Iranian VPS

## Run it

```bash
npm install
cp .env.example .env.local   # optional; defaults work for development
npm run dev                  # http://localhost:3000
```

Checks (also run in CI):

```bash
npm run check          # eslint, stylelint, types, unit tests
npm run tokens:check   # generated CSS tokens match docs/design-system/tokens.json
npm run build
npm run test:e2e       # visual, accessibility (axe) and budget tests against the build
npm run lighthouse     # Lighthouse mobile gates on an indexable build
```

The gates and their thresholds are described in `docs/quality-gates.md`.

## Layout

```
src/
  app/          routes: home, products, category/[slug], product/[slug], search, contact, policies/[slug], api/inquiry
  components/   ui (small blocks), blocks (sections), scenes (drawn art), features (stateful), see docs/architecture.md
  styles/       cascade layers, generated design tokens, legacy styles (shrinking)
  lib/
    catalog/    the only place the UI reads products from (swap the source later, see docs/architecture.md)
    persian.ts  normalisation, Persian-aware search key, Toman formatting
    listing.ts  URL parameters for filters, sorting, pagination
    seo.ts      JSON-LD (Product, BreadcrumbList, store) and absolute URLs
    inquiry.ts  validation shared by the form and the API
    server/     server-only code (inquiry storage, rate limiting)
  data/         SAMPLE catalog (replaced by the client's real data)
docs/           architecture, Iran-specific constraints, catalog import, open content questions
```

## Going live checklist

1. Load the real catalog (`docs/catalog-import.md`) and replace the placeholders in `src/lib/site.ts`.
2. Review the policy texts in `src/lib/policies.ts` with someone qualified in Iranian consumer law.
3. Set `DEMO_MODE=false` and the real `SITE_URL`.
4. Check performance from inside Iran, not only from abroad.

See `docs/` for the reasoning behind these steps, and `docs/roadmap.md` for the full phase-by-phase build plan.
