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

/** Every value of every key, so `?type=a&type=b` keeps both. Callers then check them against the catalogue. */
export function multiParams(params: RawParams): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [k, v] of Object.entries(params)) {
    const list = (Array.isArray(v) ? v : [v]).filter((x): x is string => typeof x === "string" && x !== "");
    if (list.length) out[k] = list;
  }
  return out;
}

export interface ListingState {
  /** Search text, on the search page. */
  q?: string;
  selection: Record<string, string[]>;
  sort?: SortKey;
  page?: number;
}

/** The URL of a listing state. Filters are plain query parameters so every state is a link that can be shared. */
export function listingHref(base: string, state: ListingState): string {
  const usp = new URLSearchParams();
  if (state.q) usp.set("q", state.q);
  for (const [k, values] of Object.entries(state.selection)) for (const v of values) usp.append(k, v);
  if (state.sort && state.sort !== "newest") usp.set("sort", state.sort);
  if (state.page && state.page > 1) usp.set("page", String(state.page));
  const qs = usp.toString();
  return qs ? `${base}?${qs}` : base;
}

/** The state after switching one option on or off. Any change returns to page 1. */
export function toggleOption(state: ListingState, key: string, value: string): ListingState {
  const current = state.selection[key] ?? [];
  const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
  const selection = { ...state.selection };
  if (next.length) selection[key] = next;
  else delete selection[key];
  return { ...state, selection, page: 1 };
}
