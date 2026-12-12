import Link from "next/link";
import { FilterPanel } from "./FilterPanel";
import { FilterSheet } from "./FilterSheet";
import { FlipGrid } from "./FlipGrid";
import { ListingFrame } from "./ListingFrame";
import { ShopProductCard } from "@/components/features/shop/ShopProductCard";
import { CompareBar } from "@/components/features/shop/CompareBar";
import { BreadcrumbNav, type CrumbItem } from "@/components/ui/BreadcrumbNav";
import { ButtonLink } from "@/components/ui/Button";
import { RemovableChipLink } from "@/components/ui/Chip";
import { categoryIconName } from "@/components/ui/category-icon-name";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { Pagination } from "@/components/ui/Pagination";
import { listCategories, listAllProducts, type Category } from "@/lib/catalog";
import { preloadSiteFonts } from "@/lib/fonts";
import { listingHref, SORT_LABELS, toggleOption } from "@/lib/listing";
import { resolveListing } from "@/lib/listing-view";
import type { RawParams } from "@/lib/listing";
import { formatNumber } from "@/lib/persian";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import type { SortKey } from "@/lib/catalog";
import "./ProductListingView.css";

type Props = {
  /** The category being shown, or nothing for the whole catalogue. */
  category?: Category;
  basePath: string;
  title: string;
  intro: string[];
  crumbs: CrumbItem[];
  params: RawParams;
};

/**
 * A product list with filters. The server works out the list from the URL and draws it; every filter, sort and page is a
 * plain link, so the page works without JavaScript and any state can be shared. `ListingFrame` and `FlipGrid` only add the
 * in-place update and the glide on top.
 */
export function ProductListingView({ category, basePath, title, intro, crumbs, params }: Props) {
  preloadSiteFonts();
  const view = resolveListing(category?.slug, params);
  const { state, groups, active, total, items, pages } = view;
  const page = state.page ?? 1;
  const sortKeys = Object.keys(SORT_LABELS) as SortKey[];
  const inScope = listAllProducts().filter((p) => !category || p.categorySlug === category.slug).length;
  const href = (next = state) => listingHref(basePath, next);
  const clearHref = href({ selection: {}, sort: state.sort });

  const panel = <FilterPanel groups={groups} state={state} basePath={basePath} />;

  return (
    <>
      <header className="ds ds-dark ds-listhead">
        <div className="ds-wrap ds-listhead__inner">
          <BreadcrumbNav items={crumbs} />
          <div className="ds-listhead__title">
            {category && <Icon name={categoryIconName(category.slug)} on size={64} className="ds-listhead__icon" />}
            <h1>{title}</h1>
          </div>
          <div className="ds-listhead__intro">
            {intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <CategorySwitch current={category?.slug} />
        </div>
      </header>

      <ListingFrame>
        <div className="ds-wrap ds-listing__layout">
          <aside className="ds-listing__rail" aria-label="فیلتر محصولات">
            <div className="ds-listing__rail-head">
              <h2>فیلتر</h2>
              {active.length > 0 && (
                <a href={clearHref} data-listing="filter" className="ds-listing__clear">
                  پاک کردن همه
                </a>
              )}
            </div>
            {panel}
          </aside>

          <section id="results" className="ds-listing__results" aria-labelledby="results-title">
            <h2 id="results-title" className="ds-visually-hidden">
              محصولات
            </h2>
            <div className="ds-listing__bar">
              <FilterSheet active={active.length} count={total}>
                {panel}
              </FilterSheet>
              <p className="ds-listing__count" role="status" aria-atomic="true">
                {active.length > 0 ? `${formatNumber(total)} محصول از ${formatNumber(inScope)}` : `${formatNumber(total)} محصول`}
              </p>
              <nav className="ds-listing__sort" aria-label="مرتب‌سازی">
                <span className="ds-listing__sort-label">مرتب‌سازی:</span>
                {sortKeys.map((k) => {
                  const selected = (state.sort ?? "newest") === k;
                  return (
                    <a
                      key={k}
                      href={href({ ...state, sort: k, page: 1 })}
                      data-listing="sort"
                      className="ds-chip"
                      data-selected={selected}
                      aria-current={selected ? "true" : undefined}
                    >
                      {selected && <span className="ds-chip__mark" aria-hidden="true" />}
                      <span>{SORT_LABELS[k]}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {active.length > 0 && (
              <ul className="ds-listing__active" aria-label="فیلترهای فعال">
                {active.map((a) => (
                  <li key={`${a.key}:${a.value}`}>
                    <RemovableChipLink href={href(toggleOption(state, a.key, a.value))} prefetch={false} data-listing="filter">
                      {a.label}
                    </RemovableChipLink>
                  </li>
                ))}
              </ul>
            )}

            {items.length === 0 ? (
              <EmptyState
                title="محصولی با این فیلترها پیدا نشد"
                action={
                  <ButtonLink href={clearHref} variant="secondary" prefetch={false}>
                    پاک کردن فیلترها
                  </ButtonLink>
                }
              >
                یکی از فیلترها را بردارید، یا اندازه و مدل مورد نظرتان را به ما بگویید تا برایتان پیدا کنیم.
              </EmptyState>
            ) : (
              <FlipGrid className="ds-listing__grid">
                {items.map((p) => (
                  <li key={p.slug} data-flip={p.slug} className="ds-listing__cell">
                    <ShopProductCard product={p} />
                  </li>
                ))}
              </FlipGrid>
            )}

            {items.length === 0 && view.relaxations.length > 0 && (
              <div className="ds-listing__relax">
                <h2>با برداشتن یک فیلتر</h2>
                <ul>
                  {view.relaxations.map((r) => (
                    <li key={`${r.key}:${r.value}`}>
                      <a href={href(toggleOption(state, r.key, r.value))} data-listing="filter">
                        بدون «{r.label}»: {formatNumber(r.count)} محصول
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Pagination page={page} pageCount={pages} href={(n) => href({ ...state, page: n })} />

            <p className="ds-listing__help">
              مدل مورد نظرتان را نمی‌بینید؟ <a href={site.contact.phoneHref}>با فروشگاه تماس بگیرید</a>؛ بسیاری از مدل‌ها به‌صورت سفارشی تأمین می‌شود.
            </p>
          </section>
        </div>
        <CompareBar />
      </ListingFrame>

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemListJsonLd(title, items)} />
    </>
  );
}

/** Links to the other categories, so a shopper who picked the wrong one is one tap from the right one. */
function CategorySwitch({ current }: { current?: string }) {
  const all = listAllProducts();
  const categories = listCategories();
  return (
    <nav className="ds-listhead__switch" aria-label="دسته‌ها">
      <ul>
        <li>
          <Link href="/products" prefetch={false} className="ds-chip" data-selected={!current} aria-current={!current ? "true" : undefined}>
            {!current && <span className="ds-chip__mark" aria-hidden="true" />}
            <span>همه</span>
            <span className="ds-chip__count ds-num">{formatNumber(all.length)}</span>
          </Link>
        </li>
        {categories.map((c) => {
          const selected = c.slug === current;
          return (
            <li key={c.slug}>
              <Link href={`/category/${c.slug}`} prefetch={false} className="ds-chip" data-selected={selected} aria-current={selected ? "true" : undefined}>
                {selected && <span className="ds-chip__mark" aria-hidden="true" />}
                <span>{c.name}</span>
                <span className="ds-chip__count ds-num">{formatNumber(all.filter((p) => p.categorySlug === c.slug).length)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
