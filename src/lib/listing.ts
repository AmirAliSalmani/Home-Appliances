import type { Availability, ProductQuery, SortKey } from "@/lib/catalog";

export const SORT_LABELS: Record<SortKey, string> = {
  newest: "پیش‌فرض",
  "price-asc": "ارزان‌ترین",
  "price-desc": "گران‌ترین",
};

const SORTS = Object.keys(SORT_LABELS) as SortKey[];
const AVAILS: Availability[] = ["in-stock", "on-order", "out-of-stock"];

export type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Whitelists and parses URL params so nothing unexpected reaches the catalog. */
export function parseListingParams(params: RawParams): ProductQuery & { page: number } {
  const sort = first(params.sort);
  const availability = first(params.availability);
  const page = Number.parseInt(first(params.page) ?? "1", 10);
  return {
    brand: first(params.brand) || undefined,
    sort: SORTS.includes(sort as SortKey) ? (sort as SortKey) : undefined,
    availability: AVAILS.includes(availability as Availability) ? (availability as Availability) : undefined,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function buildHref(base: string, params: Record<string, string | number | undefined>): string {
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "" && !(k === "page" && v === 1)) usp.set(k, String(v));
  }
  const qs = usp.toString();
  return qs ? `${base}?${qs}` : base;
}

export const PAGE_SIZE = 12;
