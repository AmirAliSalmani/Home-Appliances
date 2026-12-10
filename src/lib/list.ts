/**
 * Pure logic for the customer's request list (quote basket) so it can be unit tested.
 * The browser storage and React wiring live in components/list/ListProvider.tsx.
 */
export interface ListItem {
  sku: string;
  slug: string;
  name: string;
  qty: number;
}

export const MAX_ITEMS = 30;
export const MAX_QTY = 999;

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1));

export function addItem(items: ListItem[], item: Omit<ListItem, "qty">, qty = 1): ListItem[] {
  const existing = items.find((i) => i.sku === item.sku);
  if (existing) return items.map((i) => (i.sku === item.sku ? { ...i, qty: clampQty(i.qty + qty) } : i));
  if (items.length >= MAX_ITEMS) return items;
  return [...items, { ...item, qty: clampQty(qty) }];
}

export function setQty(items: ListItem[], sku: string, qty: number): ListItem[] {
  return items.map((i) => (i.sku === sku ? { ...i, qty: clampQty(qty) } : i));
}

export function removeItem(items: ListItem[], sku: string): ListItem[] {
  return items.filter((i) => i.sku !== sku);
}

export function totalQty(items: ListItem[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

/** Defensive parse of whatever is in storage: ignore anything malformed instead of crashing. */
export function parseStored(raw: string | null): ListItem[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const out: ListItem[] = [];
    for (const row of data) {
      if (!row || typeof row !== "object") continue;
      const r = row as Record<string, unknown>;
      if (typeof r.sku !== "string" || typeof r.slug !== "string" || typeof r.name !== "string") continue;
      out.push({ sku: r.sku.slice(0, 40), slug: r.slug.slice(0, 120), name: r.name.slice(0, 160), qty: clampQty(Number(r.qty)) });
      if (out.length >= MAX_ITEMS) break;
    }
    return out;
  } catch {
    return [];
  }
}
