import { describe, expect, it } from "vitest";
import { alternativesTo, getProduct, listCategories, listAllProducts, pairedProducts, queryProducts } from "./index";

describe("catalog data integrity", () => {
  it("has unique product slugs and SKUs", () => {
    const all = listAllProducts();
    expect(new Set(all.map((p) => p.slug)).size).toBe(all.length);
    expect(new Set(all.map((p) => p.sku)).size).toBe(all.length);
  });
  it("assigns every product to an existing category", () => {
    const slugs = new Set(listCategories().map((c) => c.slug));
    for (const p of listAllProducts()) expect(slugs.has(p.categorySlug)).toBe(true);
  });
  it("only uses positive prices", () => {
    for (const p of listAllProducts()) if (p.priceToman !== null) expect(p.priceToman).toBeGreaterThan(0);
  });
});

describe("queryProducts", () => {
  it("filters by category", () => {
    const hoods = queryProducts({ categorySlug: "hoods" });
    expect(hoods.length).toBeGreaterThan(0);
    expect(hoods.every((p) => p.categorySlug === "hoods")).toBe(true);
  });
  it("finds products regardless of Arabic/Persian letters and half-spaces", () => {
    expect(queryProducts({ text: "سينک" }).length).toBeGreaterThan(0);
    expect(queryProducts({ text: "تک لگن" }).length).toBe(queryProducts({ text: "تک‌لگن" }).length);
  });
  it("finds products despite a typo", () => {
    expect(queryProducts({ text: "سینگ" }).length).toBeGreaterThan(0);
    expect(queryProducts({ text: "شومینای" }).length).toBeGreaterThan(0);
    expect(queryProducts({ text: "کفشدوزک" })).toHaveLength(0);
  });
  it("sorts unpriced products last in both directions", () => {
    const asc = queryProducts({ categorySlug: "hoods", sort: "price-asc" });
    const desc = queryProducts({ categorySlug: "hoods", sort: "price-desc" });
    expect(asc.at(-1)?.priceToman).toBeNull();
    expect(desc.at(-1)?.priceToman).toBeNull();
  });
  it("looks up a product by slug", () => {
    expect(getProduct("sample-sink-double-bowl-120")?.sku).toBe("SNK-1201");
    expect(getProduct("nope")).toBeUndefined();
  });
});

describe("companions and alternatives", () => {
  it("only points to products that exist", () => {
    for (const p of listAllProducts()) for (const slug of p.pairsWith ?? []) expect(getProduct(slug), `${p.slug} -> ${slug}`).toBeDefined();
  });
  it("lists the paired products in order", () => {
    const sink = getProduct("sample-sink-double-bowl-120")!;
    expect(pairedProducts(sink).map((p) => p.categorySlug)).toEqual(["faucets", "faucets"]);
  });
  it("offers only in-stock products of the same category as alternatives", () => {
    const oven = getProduct("sample-oven-built-in-gas-65")!;
    const alt = alternativesTo(oven);
    expect(alt.length).toBeGreaterThan(0);
    expect(alt.every((p) => p.categorySlug === "ovens" && p.availability === "in-stock" && p.slug !== oven.slug)).toBe(true);
  });
});
