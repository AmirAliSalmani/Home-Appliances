import { describe, expect, it } from "vitest";
import { buildHref, parseListingParams } from "./listing";

describe("parseListingParams", () => {
  it("ignores unknown sort and availability values", () => {
    const q = parseListingParams({ sort: "hack", availability: "nope" });
    expect(q.sort).toBeUndefined();
    expect(q.availability).toBeUndefined();
  });
  it("defaults to page 1 for bad input", () => {
    expect(parseListingParams({ page: "-3" }).page).toBe(1);
    expect(parseListingParams({ page: "abc" }).page).toBe(1);
  });
  it("keeps valid values", () => {
    const q = parseListingParams({ sort: "price-asc", availability: "in-stock", page: "2", brand: "x" });
    expect(q).toMatchObject({ sort: "price-asc", availability: "in-stock", page: 2, brand: "x" });
  });
});

describe("buildHref", () => {
  it("omits empty values and page 1", () => {
    expect(buildHref("/products", { sort: undefined, page: 1, brand: "" })).toBe("/products");
  });
  it("encodes values", () => {
    expect(buildHref("/products", { brand: "نمونه‌برند الف" })).toContain("brand=");
  });
});
