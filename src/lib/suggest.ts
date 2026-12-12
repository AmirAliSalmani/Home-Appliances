import { listCategories, queryProducts } from "@/lib/catalog";
import { fuzzyMatches } from "@/lib/fuzzy";
import { searchKey } from "@/lib/persian";

export interface Suggestion {
  type: "product" | "category";
  label: string;
  hint?: string;
  href: string;
}

/** Search-as-you-type results: matching categories first, then products. Persian-aware. */
export function suggest(text: string, limit = 8): Suggestion[] {
  const needle = searchKey(text);
  if (needle.length < 2) return [];
  const cats: Suggestion[] = listCategories()
    .filter((c) => searchKey(c.name).includes(needle) || fuzzyMatches(text, c.name))
    .map((c) => ({ type: "category", label: c.name, hint: "دسته‌بندی", href: `/category/${c.slug}` }));
  const prods: Suggestion[] = queryProducts({ text })
    .slice(0, limit)
    .map((p) => ({ type: "product", label: p.name, hint: p.brand, href: `/product/${p.slug}` }));
  return [...cats.slice(0, 3), ...prods].slice(0, limit);
}
