# Loading the real catalog

The owner will provide a product spreadsheet later. Until then `src/data/sample-catalog.ts` holds invented
sample products (every one has `isSample: true`).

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
| `image_files` | text | Photo file names, if any |

## Process

1. Receive the spreadsheet and photos.
2. A script converts it to the typed catalog format and reports problems (duplicate SKUs, missing
   weights on heavy items, unknown categories) instead of importing silently.
3. Set `isSample: false`, review a sample of pages with the owner, then turn off demo mode.

The importer is not built yet because the real column layout is unknown.
