import type { Product } from "@/lib/catalog/types";
import { site } from "@/lib/site";

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The social card used when a page has no picture of its own. Pages that set their own `openGraph` must repeat it, because Next replaces the parent's value whole. */
export const defaultOgImages = [{ url: "/og-default.png", width: 1200, height: 630, alt: site.name }];

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

const AVAILABILITY: Record<Product["availability"], string> = {
  "in-stock": "https://schema.org/InStock",
  "on-order": "https://schema.org/BackOrder",
  "out-of-stock": "https://schema.org/OutOfStock",
};

/**
 * Product structured data. Offers are only emitted when a public price exists:
 * we never publish a made-up price.
 * schema.org has no Toman code, so price is converted to Rial (IRR, 1 Toman = 10 Rial).
 */
export function productJsonLd(product: Product, categoryName: string) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.summary,
    brand: { "@type": "Brand", name: product.brand },
    category: categoryName,
    url: absoluteUrl(`/product/${product.slug}`),
  };
  if (product.images.length) data.image = product.images.map((src) => absoluteUrl(src));
  if (product.weightKg) data.weight = { "@type": "QuantitativeValue", value: product.weightKg, unitCode: "KGM" };
  if (product.priceToman !== null) {
    data.offers = {
      "@type": "Offer",
      priceCurrency: "IRR",
      price: product.priceToman * 10,
      availability: AVAILABILITY[product.availability],
      url: absoluteUrl(`/product/${product.slug}`),
      seller: { "@type": "Organization", name: site.name },
    };
  }
  return data;
}

/** schema.org day names for the shop's open days, from the opening rule (JavaScript numbering, 0 = Sunday). */
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

const hh = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

/**
 * The shop as a local business. Phone, address and hours are included only once the owner has confirmed them
 * (`site.contact.confirmed`), because wrong contact details in search results are worse than none.
 */
export function storeJsonLd() {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    name: site.name,
    url: site.url,
    description: site.tagline,
    areaServed: { "@type": "Country", name: "ایران" },
  };
  if (!site.contact.confirmed) return base;
  const rule = site.contact.openingRule;
  return {
    ...base,
    telephone: site.contact.phoneHref,
    address: { "@type": "PostalAddress", streetAddress: site.contact.address, addressCountry: "IR" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES.filter((_, i) => !(rule.closedDays as readonly number[]).includes(i)),
      opens: hh(rule.opensAt),
      closes: hh(rule.closesAt),
    },
  };
}

/** The products on a listing page, so search engines see the list as a list. */
export function itemListJsonLd(name: string, products: Pick<Product, "slug" | "name">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: absoluteUrl(`/product/${p.slug}`),
    })),
  };
}
