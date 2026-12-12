/**
 * The only module the UI imports to read catalog data.
 *
 * Phase 1 reads the in-repo data file. When the real catalog is large (or edited by staff),
 * only this file changes: swap `source` for a database or spreadsheet-backed implementation
 * that satisfies `CatalogSource`. Pages and components do not change.
 */
import generated from "@/data/catalog.generated.json";
import { categories, products as sampleProducts } from "@/data/sample-catalog";
import { fuzzyMatches } from "@/lib/fuzzy";
import { searchKey } from "@/lib/persian";
import type { Category, Product, ProductQuery } from "./types";

export interface CatalogSource {
  categories(): Category[];
  products(): Product[];
}

/** The imported catalogue replaces the sample one as soon as it has any products. */
const products: Product[] = (generated.products as Product[]).length > 0 ? (generated.products as Product[]) : sampleProducts;

const source: CatalogSource = {
  categories: () => categories,
  products: () => products,
};

export function listCategories(): Category[] {
  return [...source.categories()].sort((a, b) => a.order - b.order);
}

export function getCategory(slug: string): Category | undefined {
  return source.categories().find((c) => c.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return source.products().find((p) => p.slug === slug);
}

export function getProductBySku(sku: string): Product | undefined {
  return source.products().find((p) => p.sku === sku);
}

export function listAllProducts(): Product[] {
  return source.products();
}

export function listBrands(categorySlug?: string): string[] {
  const set = new Set<string>();
  for (const p of source.products()) {
    if (!categorySlug || p.categorySlug === categorySlug) set.add(p.brand);
  }
  return [...set].sort((a, b) => a.localeCompare(b, "fa"));
}

export function queryProducts(query: ProductQuery = {}): Product[] {
  const { categorySlug, brand, availability, sort = "newest", text } = query;
  const needle = text ? searchKey(text) : "";
  let result = source.products().filter((p) => {
    if (categorySlug && p.categorySlug !== categorySlug) return false;
    if (brand && p.brand !== brand) return false;
    if (availability && p.availability !== availability) return false;
    if (needle) {
      const text = [p.name, p.brand, p.sku, p.summary, ...p.features, ...p.specs.map((s) => s.value)].join(" ");
      // Exact first (cheap and precise), then tolerant of a typo or a missing half-space.
      if (!searchKey(text).includes(needle) && !fuzzyMatches(query.text ?? "", text)) return false;
    }
    return true;
  });

  if (sort === "price-asc" || sort === "price-desc") {
    const dir = sort === "price-asc" ? 1 : -1;
    // Products without a public price always go last, whichever direction.
    result = [...result].sort((a, b) => {
      if (a.priceToman === null && b.priceToman === null) return 0;
      if (a.priceToman === null) return 1;
      if (b.priceToman === null) return -1;
      return (a.priceToman - b.priceToman) * dir;
    });
  }
  return result;
}

/** Products set by hand as usual companions of this one, in the order given, skipping any that no longer exist. */
export function pairedProducts(product: Product): Product[] {
  return (product.pairsWith ?? []).map(getProduct).filter((p): p is Product => Boolean(p));
}

/** In-stock products of the same category, for when this one cannot be bought now. */
export function alternativesTo(product: Product, limit = 3): Product[] {
  return source
    .products()
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug && p.availability === "in-stock")
    .slice(0, limit);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return source
    .products()
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, limit);
}

export type { Category, Product, ProductQuery, SortKey, Availability, Dimensions, InstallationNeed, SpecRow } from "./types";
