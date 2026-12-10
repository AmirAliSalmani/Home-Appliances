"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { addItem, parseStored, removeItem, setQty, totalQty, type ListItem } from "@/lib/list";

/**
 * Browser-side state for the request list and the compare selection, kept in localStorage
 * (no account needed) and read through useSyncExternalStore. Server rendering and the first
 * client render see an empty state, then React switches to the stored value, so markup never mismatches.
 */
const LIST_KEY = "ha:list:v1";
const COMPARE_KEY = "ha:compare:v1";
export const MAX_COMPARE = 3;

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb); // other tabs
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function read(key: string): string {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage full or blocked: the state simply does not persist */
  }
  emit();
}

const noopSubscribe = () => () => {};
const serverSnapshot = () => "";

function parseCompare(raw: string): string[] {
  try {
    const data: unknown = JSON.parse(raw || "[]");
    return Array.isArray(data) ? data.filter((x): x is string => typeof x === "string").slice(0, MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

interface ShopState {
  ready: boolean;
  items: ListItem[];
  count: number;
  has: (sku: string) => boolean;
  add: (item: Omit<ListItem, "qty">, qty?: number) => void;
  setItemQty: (sku: string, qty: number) => void;
  remove: (sku: string) => void;
  clear: () => void;
  compare: string[];
  inCompare: (sku: string) => boolean;
  toggleCompare: (sku: string) => "added" | "removed" | "full";
  clearCompare: () => void;
}

const Ctx = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const rawList = useSyncExternalStore(subscribe, () => read(LIST_KEY), serverSnapshot);
  const rawCompare = useSyncExternalStore(subscribe, () => read(COMPARE_KEY), serverSnapshot);

  const items = useMemo(() => parseStored(rawList || null), [rawList]);
  const compare = useMemo(() => parseCompare(rawCompare), [rawCompare]);

  const saveList = useCallback((next: ListItem[]) => write(LIST_KEY, JSON.stringify(next)), []);
  const saveCompare = useCallback((next: string[]) => write(COMPARE_KEY, JSON.stringify(next)), []);

  const value = useMemo<ShopState>(
    () => ({
      ready,
      items,
      count: totalQty(items),
      has: (sku) => items.some((i) => i.sku === sku),
      add: (item, qty = 1) => saveList(addItem(items, item, qty)),
      setItemQty: (sku, qty) => saveList(setQty(items, sku, qty)),
      remove: (sku) => saveList(removeItem(items, sku)),
      clear: () => saveList([]),
      compare,
      inCompare: (sku) => compare.includes(sku),
      toggleCompare: (sku) => {
        if (compare.includes(sku)) {
          saveCompare(compare.filter((s) => s !== sku));
          return "removed";
        }
        if (compare.length >= MAX_COMPARE) return "full";
        saveCompare([...compare, sku]);
        return "added";
      },
      clearCompare: () => saveCompare([]),
    }),
    [ready, items, compare, saveList, saveCompare],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
