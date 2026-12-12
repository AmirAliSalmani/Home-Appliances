/**
 * Filters ("facets") for listing pages.
 *
 * What a category can be filtered by is data, not markup: this file lists, per category, which spec row feeds which
 * filter. The listing page asks `buildFacetGroups` for the groups to draw and `filterByFacets` for the products to show,
 * so a new filter is one line here and nothing else changes. Options are read from the products themselves, so a filter
 * only ever offers values that exist, and an option's count is what the shopper gets if they pick it.
 */
import { normalizePersian } from "@/lib/persian";
import type { Category, Product } from "./types";

export type Selection = Record<string, string[]>;

export interface FacetDef {
  /** Query-string key. Short, Latin, stable: it appears in shared links. */
  key: string;
  label: string;
  read: (product: Product) => string | undefined;
  /** Text shown for a value when it differs from the value itself (availability, category). */
  labelOf?: (value: string) => string;
}

export interface FacetOption {
  value: string;
  label: string;
  /** Products the shopper would see after choosing this option (with every other filter kept). */
  count: number;
  selected: boolean;
}

export interface FacetGroup {
  key: string;
  label: string;
  options: FacetOption[];
}

/** Reads the first spec row whose label matches one of the given labels. */
function spec(key: string, label: string, ...rows: string[]): FacetDef {
  return { key, label, read: (p) => p.specs.find((s) => rows.includes(s.label))?.value };
}

const AVAILABILITY_LABELS: Record<string, string> = {
  "in-stock": "موجود در انبار",
  "on-order": "سفارشی",
  "out-of-stock": "ناموجود",
};

const brand: FacetDef = { key: "brand", label: "برند", read: (p) => p.brand };
const availability: FacetDef = {
  key: "stock",
  label: "موجودی",
  read: (p) => p.availability,
  labelOf: (v) => AVAILABILITY_LABELS[v] ?? v,
};

/** Category-specific filters, in the order they are shown. */
const BY_CATEGORY: Record<string, FacetDef[]> = {
  sinks: [spec("mount", "نوع نصب", "نوع نصب"), spec("bowls", "تعداد لگن", "تعداد لگن"), spec("material", "جنس", "جنس")],
  hoods: [spec("type", "نوع", "نوع"), spec("width", "عرض", "عرض")],
  ovens: [spec("type", "نوع", "نوع"), spec("capacity", "ظرفیت", "ظرفیت")],
  cooktops: [spec("burners", "تعداد شعله", "تعداد شعله"), spec("surface", "جنس صفحه", "صفحه")],
  faucets: [spec("type", "نوع", "نوع"), spec("finish", "رنگ و آبکاری", "آبکاری", "رنگ")],
  hardware: [spec("type", "نوع", "نوع")],
  mdf: [spec("thickness", "ضخامت", "ضخامت"), spec("finish", "سطح", "سطح")],
};

/** The filters for one category, or for the whole catalogue when no category is given. */
export function facetDefs(categorySlug: string | undefined, categories: Category[]): FacetDef[] {
  if (!categorySlug) {
    const names = new Map(categories.map((c) => [c.slug, c.name]));
    const category: FacetDef = { key: "cat", label: "دسته", read: (p) => p.categorySlug, labelOf: (v) => names.get(v) ?? v };
    return [category, brand, availability];
  }
  return [...(BY_CATEGORY[categorySlug] ?? []), brand, availability];
}

const sortKey = (value: string) => {
  const digits = normalizePersian(value).match(/\d+(\.\d+)?/);
  return digits ? Number(digits[0]) : Number.NaN;
};

/** Numbers in order (۶۰ before ۹۰), everything else alphabetical in Persian. */
function compareValues(a: string, b: string) {
  const na = sortKey(a);
  const nb = sortKey(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
  return a.localeCompare(b, "fa");
}

function matches(product: Product, defs: FacetDef[], selection: Selection, skip?: string) {
  return defs.every((d) => {
    if (d.key === skip) return true;
    const chosen = selection[d.key];
    if (!chosen?.length) return true;
    const value = d.read(product);
    return value !== undefined && chosen.includes(value);
  });
}

/** Within one filter the options are alternatives (or); between filters they narrow the list (and). */
export function filterByFacets(products: Product[], defs: FacetDef[], selection: Selection): Product[] {
  return products.filter((p) => matches(p, defs, selection));
}

/**
 * The groups to draw. Counts for a group ignore that group's own choice, so picking "مورب" still shows how many
 * "تخت" there are. Filters with fewer than two distinct values are left out: they would filter nothing.
 */
export function buildFacetGroups(products: Product[], defs: FacetDef[], selection: Selection): FacetGroup[] {
  const groups: FacetGroup[] = [];
  for (const def of defs) {
    const values = new Set<string>();
    for (const p of products) {
      const v = def.read(p);
      if (v !== undefined) values.add(v);
    }
    if (values.size < 2) continue;
    const chosen = selection[def.key] ?? [];
    const options = [...values].sort(compareValues).map((value) => ({
      value,
      label: def.labelOf?.(value) ?? value,
      count: products.filter((p) => def.read(p) === value && matches(p, defs, selection, def.key)).length,
      selected: chosen.includes(value),
    }));
    groups.push({ key: def.key, label: def.label, options });
  }
  return groups;
}

/** Keeps only keys and values that exist, so nothing from a URL reaches the catalogue unchecked. */
export function sanitizeSelection(raw: Record<string, string[]>, products: Product[], defs: FacetDef[]): Selection {
  const out: Selection = {};
  for (const def of defs) {
    const known = new Set(products.map((p) => def.read(p)).filter((v): v is string => v !== undefined));
    const wanted = (raw[def.key] ?? []).filter((v) => known.has(v));
    if (wanted.length) out[def.key] = [...new Set(wanted)];
  }
  return out;
}
