import { listCategories, queryProducts, type Category } from "@/lib/catalog";
import { FIT_CATEGORIES } from "@/lib/fit";
import { formatNumber, formatToman } from "@/lib/persian";

/** What the hero shows about one category when a shopper taps its appliance. Built on the server from the catalog. */
export type KitchenItem = {
  slug: string;
  name: string;
  summary: string;
  href: string;
  /** "۳ مدل، ۲ موجود" */
  stock: string;
  /** "از ۴٬۵۰۰٬۰۰۰ تا ۱۲٬۰۰۰٬۰۰۰ تومان", or null when no model has a public price. */
  price: string | null;
  /** "۶۰، ۸۰، ۱۲۰ سانتی‌متر", or null when the models carry no width. */
  widths: string | null;
  /** Links to the home page's size check, for the categories it supports. */
  fitHref: string | null;
  products: { slug: string; name: string; href: string; price: string }[];
};

function describe(c: Category): KitchenItem {
  const all = queryProducts({ categorySlug: c.slug, sort: "price-asc" });
  const inStock = all.filter((p) => p.availability === "in-stock");
  const prices = all.map((p) => p.priceToman).filter((n): n is number => n !== null);
  const widths = [...new Set(all.map((p) => p.dimensions?.widthCm).filter((n): n is number => n !== undefined))].sort((a, b) => a - b);
  const min = prices[0];
  const max = prices[prices.length - 1];

  return {
    slug: c.slug,
    name: c.name,
    summary: c.summary,
    href: `/category/${c.slug}`,
    stock: inStock.length ? `${formatNumber(all.length)} مدل، ${formatNumber(inStock.length)} موجود` : `${formatNumber(all.length)} مدل`,
    price: min === undefined ? null : min === max ? formatToman(min) : `از ${formatNumber(min)} تا ${formatToman(max!)}`,
    widths: widths.length ? `${widths.map(formatNumber).join("، ")} سانتی‌متر` : null,
    fitHref: c.slug in FIT_CATEGORIES ? "/#home-measure" : null,
    products: (inStock.length ? inStock : all)
      .filter((p) => p.priceToman !== null)
      .slice(0, 2)
      .map((p) => ({ slug: p.slug, name: p.name, href: `/product/${p.slug}`, price: formatToman(p.priceToman!) })),
  };
}

export function kitchenItems(): KitchenItem[] {
  return listCategories().map(describe);
}
