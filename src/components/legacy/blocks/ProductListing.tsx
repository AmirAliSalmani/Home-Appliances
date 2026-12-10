import Link from "next/link";
import { listBrands, queryProducts, type ProductQuery } from "@/lib/catalog";
import { buildHref, PAGE_SIZE, SORT_LABELS } from "@/lib/listing";
import { formatNumber } from "@/lib/persian";
import { availabilityLabels } from "@/components/legacy/ui/Availability";
import { ProductCard } from "@/components/legacy/blocks/ProductCard";
import { CompareBar } from "@/components/features/shop/CompareBar";

interface Props {
  basePath: string;
  query: ProductQuery & { page: number };
  /** Extra params to keep in links (e.g. the search text). */
  keep?: Record<string, string | undefined>;
}

/** Server-rendered listing with filters, sorting and pagination as plain links (no client JS). */
export function ProductListing({ basePath, query, keep = {} }: Props) {
  const { page, ...filters } = query;
  const all = queryProducts(filters);
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const items = all.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const brands = listBrands(filters.categorySlug);

  const href = (over: Record<string, string | number | undefined>) =>
    buildHref(basePath, { ...keep, brand: filters.brand, availability: filters.availability, sort: filters.sort, ...over, page: over.page ?? 1 });

  return (
    <div className="listing">
      <aside className="filters" aria-label="فیلتر محصولات">
        <h2 className="filters__title">فیلتر</h2>
        <details open>
          <summary>برند</summary>
          <ul>
            <li><Link href={href({ brand: undefined })} aria-current={!filters.brand ? "true" : undefined}>همه</Link></li>
            {brands.map((b) => (
              <li key={b}><Link href={href({ brand: b })} aria-current={filters.brand === b ? "true" : undefined}>{b}</Link></li>
            ))}
          </ul>
        </details>
        <details open>
          <summary>موجودی</summary>
          <ul>
            <li><Link href={href({ availability: undefined })} aria-current={!filters.availability ? "true" : undefined}>همه</Link></li>
            {Object.entries(availabilityLabels).map(([k, label]) => (
              <li key={k}><Link href={href({ availability: k })} aria-current={filters.availability === k ? "true" : undefined}>{label}</Link></li>
            ))}
          </ul>
        </details>
      </aside>

      <div className="listing__main">
        <div className="listing__bar">
          <p>{formatNumber(all.length)} محصول</p>
          <p className="sortbar">
            <span>مرتب‌سازی:</span>
            {Object.entries(SORT_LABELS).map(([k, label]) => (
              <Link key={k} href={href({ sort: k === "newest" ? undefined : k })} aria-current={(filters.sort ?? "newest") === k ? "true" : undefined}>
                {label}
              </Link>
            ))}
          </p>
        </div>

        {items.length === 0 ? (
          <p className="empty">محصولی با این مشخصات پیدا نشد. فیلترها را تغییر دهید یا با فروشگاه تماس بگیرید.</p>
        ) : (
          <div className="grid">
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav className="pager" aria-label="صفحه‌بندی">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={href({ page: n })} aria-current={n === current ? "page" : undefined}>
                {formatNumber(n)}
              </Link>
            ))}
          </nav>
        )}
      </div>
      <CompareBar />
    </div>
  );
}
