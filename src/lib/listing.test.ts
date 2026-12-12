import { describe, expect, it } from "vitest";
import { buildHref, listingHref, multiParams, parseListingParams, toggleOption } from "./listing";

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

describe("listing URLs", () => {
  it("keeps repeated values and drops empty ones", () => {
    expect(multiParams({ type: ["a", "b"], x: "", y: undefined })).toEqual({ type: ["a", "b"] });
  });
  it("builds a link for a state and leaves out defaults", () => {
    expect(listingHref("/category/hoods", { selection: {}, sort: "newest", page: 1 })).toBe("/category/hoods");
    const href = listingHref("/category/hoods", { selection: { type: ["a", "b"] }, sort: "price-asc", page: 2 });
    expect(href).toBe("/category/hoods?type=a&type=b&sort=price-asc&page=2");
  });
  it("toggles an option and returns to page 1", () => {
    const on = toggleOption({ selection: {}, page: 3 }, "type", "a");
    expect(on).toEqual({ selection: { type: ["a"] }, page: 1 });
    expect(toggleOption(on, "type", "a").selection).toEqual({});
  });
  it("keeps the search text first in the link", () => {
    expect(listingHref("/search", { q: "سینک", selection: { cat: ["sinks"] } })).toBe("/search?q=%D8%B3%DB%8C%D9%86%DA%A9&cat=sinks");
  });
});
