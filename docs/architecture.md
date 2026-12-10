# Architecture and decisions

## Principles

- **Modular:** UI never reads data files directly. It calls `src/lib/catalog`, which exposes a small
  interface (`CatalogSource`). Phase 1 backs it with an in-repo file; later it can be a database or an
  imported spreadsheet without touching pages or components.
- **Server-first:** pages render on the server. The only client-side JavaScript is the inquiry form.
  Filters, sorting and pagination are plain links, so they work without JavaScript and are crawlable.
- **No third-party origins:** fonts, scripts and maps are never loaded from other sites on first load.
  See `iran-constraints.md`.
- **Typed domain model:** `src/lib/catalog/types.ts` is the contract. Tests in `catalog.test.ts` enforce
  unique slugs and SKUs, valid categories and sane prices on whatever data is loaded.

## Decisions

| Decision | Why |
| --- | --- |
| Custom Next.js build instead of WooCommerce | The brief asks for a distinctive, maintainable product without plugin dependence. Agreed with the owner. |
| Phase 1 without payment | No budget for the first phase; payment needs eNamad, a gateway contract and (for installments) provider contracts. |
| Prices stored in Toman, schema.org output in Rial | Customers think in Toman; schema.org has no Toman currency code, so structured data uses IRR (x10). |
| `price: null` means "call for price" | Large or volatile items. The UI says "تماس بگیرید" and structured data omits the offer, so we never publish an invented price. |
| Inquiry stored in a JSONL file | Free and simple for one Node server. Isolated in `lib/server/inquiry-store.ts` so phase 2 can use a database or send an SMS. |
| Plain CSS with tokens | Small surface, no build-time dependency, logical properties keep RTL correct. |
| Demo mode on by default | Sample data must never be indexed or mistaken for real stock. |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/products`, `/category/[slug]`, `/search` | Listings with filters, sorting, pagination. Filtered URLs canonicalise to the clean path; search is `noindex`. |
| `/product/[slug]` | Product page with dimension diagram, specs, structured data |
| `/contact` | Store details and inquiry form (accepts `?sku=&name=` to prefill) |
| `/policies/[slug]` | Shipping, returns, warranty (draft text, needs review) |
| `/api/inquiry` | Validates and stores an inquiry; honeypot and in-memory rate limit |

## Phase 2 (when there is revenue)

Cart and checkout, payment gateway, eNamad, installment providers, order management in an admin panel,
SMS notifications, and a product admin so staff can edit prices and stock without a developer.
