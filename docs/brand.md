# Brand identity: "Steel and Copper"

Status: working identity. The store name "اندازه" is a placeholder (`site.name` in `src/lib/site.ts`). Everything below follows the name automatically, so when the client's real name and any existing logo arrive, change it in one place and review the logo (`src/components/Logo.tsx`).

## Idea
The store sells things people measure before they buy (sinks, hoods, ovens, MDF). The brand is **a kitchen drawn to scale**: deep petrol like enamel and steel, copper like taps and handles, warm cream like drawing paper, and a thin copper **dimension line** as the signature device.

## Logo
- Mark: front view of a two-door cabinet (petrol body, cream door outlines, copper handles) with a copper dimension line under it.
- Wordmark: Lalezar, one weight. Optional subline in Vazirmatn.
- Light and dark tones (`<Logo tone="light" />` on dark backgrounds).
- Favicon: `src/app/icon.svg` (mark without the dimension line, which is too fine at 16px).
- Motion: the dimension line draws once and the handles drop in on load; the doors open slightly on hover. Disabled under reduced motion.
- Clear space: at least the height of one door around the mark. Minimum mark size 24px.

## Colour
Tokens live in `src/app/globals.css` (`:root`) and are mirrored as data in `src/lib/brand.ts`. `src/lib/brand.test.ts` checks every text/background pairing used on the site against WCAG AA, so a colour change that hurts readability fails the build.

| Role | Token | Hex |
| --- | --- | --- |
| Brand, headings, dark bands | petrol-900 | #0b2a33 |
| Hero | petrol-800 | #0f3a46 |
| Primary action | copper-600 | #b9552a |
| Accent on dark | copper-300 | #f2b790 |
| Page | cream-50 | #fcfaf6 |
| Alternate section | cream-100 | #f6f1e8 |
| Product image backdrop | steel-100/200 | #eef1f2 / #dde3e6 |
| Text | ink / ink-soft | #11181c / #4a595f |

Use copper for one primary action per view. Never use copper-600 as small text on cream (use copper-700).

## Type
- Display: Lalezar (SIL OFL, `public/fonts/Lalezar-Arabic.woff2`), only for h1, h2, the wordmark and big numerals.
- Text: Vazirmatn variable (SIL OFL), 800 for h3 and labels, 400 to 700 elsewhere.
- Both self-hosted, preloaded, `font-display: swap`. No third-party requests.

## Motion language
Draw (lines are drawn like a plan), rise (sections ease up on scroll), respond (hover and press). Transform and opacity only, runs once, never loops, and all of it is off under `prefers-reduced-motion`.

## Where to see it
`/brand` (noindex, not in the sitemap) shows the logo, palette with measured contrast, type and motion notes.

## Open items
- Real store name and, if one exists, the existing logo or signage colours (the brand should follow it where sensible).
- Real photography replaces the drawn product illustrations (they are labelled "تصویر نمونه").
