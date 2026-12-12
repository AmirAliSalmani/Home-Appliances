import type { Product } from "@/lib/catalog/types";
import { site } from "@/lib/site";

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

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

export function storeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    url: site.url,
    telephone: site.contact.phoneHref,
    address: { "@type": "PostalAddress", streetAddress: site.contact.address, addressCountry: "IR" },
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
