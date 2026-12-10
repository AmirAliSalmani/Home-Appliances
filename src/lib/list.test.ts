import { describe, expect, it } from "vitest";
import { addItem, MAX_ITEMS, parseStored, removeItem, setQty, totalQty } from "./list";

const a = { sku: "A", slug: "a", name: "الف" };

describe("request list", () => {
  it("adds new items and merges duplicates by SKU", () => {
    let l = addItem([], a);
    l = addItem(l, a, 2);
    expect(l).toEqual([{ ...a, qty: 3 }]);
  });
  it("clamps quantity", () => {
    expect(setQty([{ ...a, qty: 1 }], "A", 0)[0]?.qty).toBe(1);
    expect(setQty([{ ...a, qty: 1 }], "A", 5000)[0]?.qty).toBe(999);
  });
  it("caps the number of distinct items", () => {
    let l: ReturnType<typeof addItem> = [];
    for (let i = 0; i < MAX_ITEMS + 5; i++) l = addItem(l, { sku: `S${i}`, slug: `s${i}`, name: "x" });
    expect(l).toHaveLength(MAX_ITEMS);
  });
  it("removes and totals", () => {
    const l = addItem(addItem([], a), { sku: "B", slug: "b", name: "ب" }, 4);
    expect(totalQty(l)).toBe(5);
    expect(removeItem(l, "A")).toHaveLength(1);
  });
  it("survives corrupt storage", () => {
    expect(parseStored("{not json")).toEqual([]);
    expect(parseStored('{"a":1}')).toEqual([]);
    expect(parseStored('[{"sku":1},{"sku":"A","slug":"a","name":"x","qty":2}]')).toEqual([{ sku: "A", slug: "a", name: "x", qty: 2 }]);
    expect(parseStored(null)).toEqual([]);
  });
});
