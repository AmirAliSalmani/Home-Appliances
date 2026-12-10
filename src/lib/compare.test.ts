import { describe, expect, it } from "vitest";
import { getProduct } from "./catalog";
import { buildCompareRows } from "./compare";

describe("buildCompareRows", () => {
  const a = getProduct("sample-hood-slanted-90")!;
  const b = getProduct("sample-hood-chimney-60")!;
  const rows = buildCompareRows([a, b]);

  it("includes key facts and merges spec labels", () => {
    expect(rows.map((r) => r.label)).toEqual(expect.arrayContaining(["برند", "قیمت", "عرض", "قدرت مکش"]));
  });
  it("marks differing rows and equal rows", () => {
    expect(rows.find((r) => r.label === "عرض")?.differs).toBe(true);
    expect(rows.find((r) => r.label === "برند")?.differs).toBe(false);
  });
  it("fills missing specs with a dash", () => {
    const row = rows.find((r) => r.label === "سطح صدا");
    expect(row?.values).toContain("—");
  });
});
