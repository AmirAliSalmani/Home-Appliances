# Component library

Everything lives in `src/components` and is shown, with every state, on the internal page `/design/components` (not indexed). Pages still use the legacy components until phase R5, so nothing visitors see has changed.

| Folder | What goes there |
| --- | --- |
| `ui/` | Small, generic parts with no knowledge of products: button, chip, badge, stock status, form controls, notice, empty and error states, skeleton, success check, toast, dialog and drawer, popover, tooltip, tabs, accordion, pagination, breadcrumbs, price tag, icon |
| `blocks/` | Parts assembled from `ui/` that know the shop: site header with menus, product card, category tile, carousel, sticky action bar |
| `features/` | Parts with behaviour and data (search, saved list, compare, vitals) |
| `scenes/` | Illustrated and animated scenes (the Living Kitchen hero, from R4) |
| `legacy/` | The old components, kept until each page moves over. Delete a file when nothing imports it |

## Rules every component follows

- **Props, not data.** `ProductCard` takes a small view model and a `visual` slot, not a catalogue `Product`, so it can be reused and tested alone.
- **Native first.** `<dialog>` for dialogs and drawers, the popover API, `<details>` for accordions, real links for pagination, CSS scroll-snap for the carousel. The browser gives focus handling, Escape and screen-reader behaviour.
- **Every state exists.** Hover, focus, active, disabled, loading and error. The showcase forces them with `data-ds-state` so a reviewer (and a screenshot) can see them without a mouse.
- **Shape as well as colour.** Selected chips get a check, stock status has three different shapes, notices have a different glyph per tone.
- **Touch targets** are at least 44 px. **Logical properties** only, so RTL is the default and LTR also works.
- **Motion** uses the tokens in `motion.md`, only transform and opacity, and is switched off by `prefers-reduced-motion`.
- **Class names** are `ds-block__element--modifier`, enforced by stylelint.

## Checked automatically

- `e2e/components.spec.ts`: dialog focus and Escape and focus return, backdrop click, tabs arrow keys in RTL, header menu, exclusive accordion, carousel buttons, toast live region, Persian digits in the number stepper.
- `e2e/a11y.spec.ts`: axe on `/design/components`, zero violations.
- `e2e/visual.spec.ts`: screenshots at three widths.

## Still to do

- Swap the old fonts for the subset fonts and drop the temporary font allowance in `e2e/budgets.spec.ts` (done together with the first page that moves over, R5).

## The home hero (R4)

`blocks/HomeHero` shows a headline and two actions beside `scenes/LivingKitchenScene`, a server-rendered SVG kitchen. The island `features/hero/LivingKitchen` only flips `data-flame`, `data-hood`, `data-tap` and `data-oven` on its wrapper; all movement is CSS driven from those attributes (transform, opacity and stroke offset only). Controls are real toggle buttons plus a native radio group for the six finishes, so the page works without touching the drawing. The entrance (hood light, then flame) plays once per session and never with reduced motion, Save-Data or low device memory. Preview at `/design/hero`; it replaces the old home hero in R5. The finish choice is remembered for the visit; wiring it to a product filter waits for the MDF filter (R7).
