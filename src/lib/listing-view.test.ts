import { describe, expect, it } from "vitest";
import { resolveListing } from "./listing-view";

describe("resolveListing", () => {
  it("shows a whole category when nothing is chosen", () => {
    const v = resolveListing("hoods", {});
    expect(v.total).toBeGreaterThan(2);
    expect(v.active).toEqual([]);
  });

  it("narrows by a filter and lists it as active", () => {
    const v = resolveListing("hoods", { type: "مورب" });
    expect(v.items.every((p) => p.name.includes("مورب"))).toBe(true);
    expect(v.active).toEqual([{ key: "type", value: "مورب", label: "نوع: مورب" }]);
  });

  it("ignores values the category does not have", () => {
    const v = resolveListing("hoods", { type: "ناشناخته", bogus: "1" });
    expect(v.state.selection).toEqual({});
    expect(v.total).toBe(resolveListing("hoods", {}).total);
  });

  it("pages after filtering and never beyond the last page", () => {
    const v = resolveListing(undefined, { page: "99" });
    expect(v.state.page).toBe(v.pages);
    expect(v.items.length).toBeGreaterThan(0);
  });

  it("suggests which filter to drop when nothing matches", () => {
    const v = resolveListing("hoods", { type: "مورب", width: "۹۰ سانتی‌متر", stock: "on-order" });
    expect(v.total).toBe(0);
    expect(v.relaxations.length).toBeGreaterThan(0);
    expect(v.relaxations.every((r) => r.count > 0)).toBe(true);
  });

  it("sorts by price within the filtered list", () => {
    const v = resolveListing("sinks", { sort: "price-asc" });
    const prices = v.items.map((p) => p.priceToman).filter((x): x is number => x !== null);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("searches the whole catalogue by text, with a typo, and keeps the text in the state", () => {
    const v = resolveListing(undefined, {}, "سینگ");
    expect(v.total).toBeGreaterThan(0);
    expect(v.state.q).toBe("سینگ");
    expect(v.items.every((p) => p.categorySlug === "sinks" || p.name.includes("سینک") || p.summary.includes("سینک"))).toBe(true);
  });
});
