# Loading the real catalog

The owner provides a product spreadsheet; the importer turns it into the site's catalog. Until a file is imported,
`src/data/sample-catalog.ts` holds invented sample products (every one has `isSample: true`).

## Columns we need

| Column | Type | Notes |
| --- | --- | --- |
| `sku` | text | The shop's own code. Unique. Never reuse. |
| `name` | text | Persian product name |
| `brand` | text | |
| `category` | text | One of the agreed categories (or a new one we add) |
| `price_toman` | number or empty | Empty means "call for price" |
| `availability` | `in-stock` / `on-order` / `out-of-stock` | |
| `width_cm`, `depth_cm`, `height_cm` | number | Needed for sinks, hoods, ovens, cooktops, sheets |
| `weight_kg` | number | Needed for shipping |
| `installation` | `none` / `recommended` / `required` | |
| `warranty_months` | number or empty | |
| `summary` | text | One sentence |
| `features` | text | Separated by `|` |
| `specs` | text | `label: value` pairs separated by `|` |
| `description` | text | Paragraphs separated by `|` |
| `pairs_with` | text | Product page names (slugs) usually bought together, separated by `|`. Optional |
| `image_files` | text | Photo file names, separated by `|`. Named `<sku>-<number>.jpg` |

## Process

1. Save the spreadsheet as **CSV UTF-8** (Excel: Save as, CSV UTF-8; Google Sheets: Download, CSV). `docs/catalog-template.csv` shows the columns and two example rows. Persian digits, Persian words for stock (موجود، سفارشی، ناموجود) and `1,200,000`-style prices are understood.
2. Put the photos in `catalog/images/`, named `<sku>-1.jpg`, `<sku>-2.jpg`, and so on.
3. `npm run catalog:images` makes the web versions in `public/products/<sku>/`: WebP, at most 2000 px, photos under 1200 px are refused and listed.
4. `npm run catalog:import -- products.csv` checks every row and prints each problem with its line number and SKU.
   - **Errors** (duplicate SKU, unknown category, a price that is not a number, an unknown stock word, a spec without a colon) stop that row.
   - **Warnings** (no weight or size on a sink, hood, oven, cooktop or MDF sheet; a price that looks like the wrong unit; a photo file that is missing; no photo at all) let the row through.
   - Nothing is written while any error remains.
5. `npm run catalog:import -- products.csv --write` replaces `src/data/catalog.generated.json`. The site uses it as soon as it holds any product.
6. Review a sample of pages with the owner, then turn off demo mode.

Page addresses are built as `<category>-<sku lowercase>` and never change when a product is renamed.
