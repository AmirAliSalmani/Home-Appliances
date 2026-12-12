import { describe, expect, it } from "vitest";
import { buildFacetGroups, facetDefs, filterByFacets, sanitizeSelection } from "./facets";
import { listAllProducts, listCategories } from "./index";

const categories = listCategories();
const hoods = listAllProducts().filter((p) => p.categorySlug === "hoods");
const defs = facetDefs("hoods", categories);

describe("facets", () => {
  it("offers only filters that have at least two values", () => {
    const keys = buildFacetGroups(hoods, defs, {}).map((g) => g.key);
    expect(keys).toContain("type");
    expect(keys).toContain("width");
    for (const g of buildFacetGroups(hoods, defs, {})) expect(g.options.length).toBeGreaterThanOrEqual(2);
  });

  it("treats options in one filter as alternatives and filters as restrictions", () => {
    const slanted = filterByFacets(hoods, defs, { type: ["مورب"] });
    const both = filterByFacets(hoods, defs, { type: ["مورب", "تخت"] });
    const narrowed = filterByFacets(hoods, defs, { type: ["مورب"], width: ["۹۰ سانتی‌متر"] });
    expect(both.length).toBeGreaterThan(slanted.length);
    expect(narrowed.length).toBeLessThan(slanted.length);
    expect(narrowed.every((p) => p.name.includes("مورب") && p.name.includes("۹۰"))).toBe(true);
  });

  it("counts an option without its own group's choice", () => {
    const groups = buildFacetGroups(hoods, defs, { type: ["مورب"] });
    const type = groups.find((g) => g.key === "type")!;
    expect(type.options.find((o) => o.value === "تخت")!.count).toBeGreaterThan(0);
    expect(type.options.find((o) => o.value === "مورب")!.selected).toBe(true);
  });

  it("counts match what choosing the option would show", () => {
    const groups = buildFacetGroups(hoods, defs, { width: ["۹۰ سانتی‌متر"] });
    for (const o of groups.find((g) => g.key === "type")!.options) {
      expect(filterByFacets(hoods, defs, { width: ["۹۰ سانتی‌متر"], type: [o.value] })).toHaveLength(o.count);
    }
  });

  it("sorts numbers by value, not alphabetically", () => {
    const widths = buildFacetGroups(hoods, defs, {}).find((g) => g.key === "width")!.options.map((o) => o.label);
    expect(widths).toEqual([...widths].sort((a, b) => parseInt(a.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))), 10) - parseInt(b.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))), 10)));
  });

  it("drops unknown keys and values from a URL", () => {
    expect(sanitizeSelection({ type: ["مورب", "x"], evil: ["1"] }, hoods, defs)).toEqual({ type: ["مورب"] });
  });

  it("gives every category at least one specific filter that works", () => {
    for (const c of categories) {
      const items = listAllProducts().filter((p) => p.categorySlug === c.slug);
      const groups = buildFacetGroups(items, facetDefs(c.slug, categories), {});
      expect(groups.some((g) => g.key !== "brand" && g.key !== "stock"), c.slug).toBe(true);
    }
  });

  it("filters the whole catalogue by category", () => {
    const all = listAllProducts();
    const d = facetDefs(undefined, categories);
    expect(filterByFacets(all, d, { cat: ["sinks"] }).every((p) => p.categorySlug === "sinks")).toBe(true);
  });
});
