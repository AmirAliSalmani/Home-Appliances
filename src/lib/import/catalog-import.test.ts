import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { categories } from "@/data/sample-catalog";
import { importCatalog } from "./catalog-import";
import { parseCsv } from "./csv";

const HEAD = "sku,name,brand,category,price_toman,availability,width_cm,depth_cm,height_cm,weight_kg,installation,warranty_months,summary,description,features,specs,pairs_with,image_files";
const run = (...lines: string[]) => importCatalog([HEAD, ...lines].join("\n"), categories);

describe("parseCsv", () => {
  it("handles quotes, doubled quotes, a BOM, line breaks in cells and semicolons", () => {
    expect(parseCsv('﻿a,b\n"x, y","he said ""hi"""\n"two\nlines",z')).toEqual([
      ["a", "b"],
      ["x, y", 'he said "hi"'],
      ["two\nlines", "z"],
    ]);
    expect(parseCsv("a;b\n1;2")).toEqual([["a", "b"], ["1", "2"]]);
  });
});

describe("importCatalog", () => {
  it("imports the template shipped in docs without errors", () => {
    const r = importCatalog(readFileSync("docs/catalog-template.csv", "utf8"), categories);
    expect(r.issues.filter((i) => i.level === "error")).toEqual([]);
    expect(r.products).toHaveLength(2);
    expect(r.products[0]).toMatchObject({ sku: "SNK-1201", priceToman: 14500000, availability: "in-stock", isSample: false });
    expect(r.products[0]!.dimensions).toEqual({ widthCm: 120, depthCm: 50, heightCm: 20 });
    expect(r.products[0]!.images).toEqual(["/products/SNK-1201/SNK-1201-1.webp", "/products/SNK-1201/SNK-1201-2.webp"]);
  });

  it("reads Persian digits and Persian words", () => {
    const r = run('A-1,"سینک",برند,سینک ظرفشویی,"۱٬۲۰۰٬۰۰۰",ناموجود,۸۰,۵۰,۲۰,۱۰,لازم,,,,,,,');
    expect(r.issues.filter((i) => i.level === "error")).toEqual([]);
    expect(r.products[0]).toMatchObject({ priceToman: 1200000, availability: "out-of-stock", installation: "required", categorySlug: "sinks" });
  });

  it("empty price means call for price", () => {
    expect(run("A-1,n,b,sinks,,موجود,80,50,20,10,none,,,,,,,").products[0]!.priceToman).toBeNull();
  });

  it("rejects a duplicate SKU, naming the first line", () => {
    const r = run("A-1,n,b,sinks,1,موجود,80,50,20,10,none,,,,,,,", "A-1,m,b,sinks,1,موجود,80,50,20,10,none,,,,,,,");
    expect(r.products).toHaveLength(1);
    expect(r.issues.find((i) => i.level === "error")?.message).toContain("تکراری");
  });

  it("rejects an unknown category, a bad price and a bad availability, each with its own message", () => {
    const r = run("B-1,n,b,tvs,1,موجود,,,,,none,,,,,,,", "B-2,n,b,sinks,abc,موجود,,,,,none,,,,,,,", "B-3,n,b,sinks,1,شاید,,,,,none,,,,,,,");
    expect(r.products).toHaveLength(0);
    expect(r.issues.filter((i) => i.level === "error").map((i) => i.message)).toEqual([
      expect.stringContaining("دسته"),
      expect.stringContaining("price_toman"),
      expect.stringContaining("وضعیت موجودی"),
    ]);
  });

  it("warns, but still imports, a sink with no size or weight and no photo", () => {
    const r = run("C-1,n,b,sinks,5000000,موجود,,,,,none,,,,,,,");
    expect(r.products).toHaveLength(1);
    const warnings = r.issues.map((i) => i.message).join(" ");
    expect(warnings).toContain("ابعاد");
    expect(warnings).toContain("وزن");
    expect(warnings).toContain("عکس");
  });

  it("warns about a price that looks like it is in the wrong unit", () => {
    expect(run("D-1,n,b,sinks,450,موجود,80,50,20,10,none,,,,,,,").issues.some((i) => i.message.includes("بسیار کم"))).toBe(true);
  });

  it("stops at once when a required column is missing", () => {
    const r = importCatalog("sku,name\nA,B", categories);
    expect(r.products).toHaveLength(0);
    expect(r.issues[0]).toMatchObject({ level: "error" });
  });

  it("drops pairs that point at nothing and says so", () => {
    const r = run("E-1,n,b,sinks,1,موجود,80,50,20,10,none,,,,,,sinks-nope,");
    expect(r.products[0]!.pairsWith).toBeUndefined();
    expect(r.issues.some((i) => i.message.includes("pairs_with"))).toBe(true);
  });

  it("flags a spec that is not label: value", () => {
    expect(run("F-1,n,b,sinks,1,موجود,80,50,20,10,none,,,,,جنس استیل,,").issues.some((i) => i.level === "error")).toBe(true);
  });

  it("lists photo files that are not in the images folder", () => {
    const r = importCatalog([HEAD, "G-1,n,b,sinks,1,موجود,80,50,20,10,none,,,,,,,G-1-1.jpg"].join("\n"), categories, { knownImages: new Set() });
    expect(r.issues.some((i) => i.message.includes("G-1-1.jpg"))).toBe(true);
  });
});
