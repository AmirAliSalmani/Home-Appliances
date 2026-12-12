import { describe, expect, it } from "vitest";
import { hoodNeed, matchingHoods, suctionOf } from "./hood";
import { listAllProducts } from "@/lib/catalog";

const base = { lengthM: 4, widthM: 3, heightM: 2.6, cooking: "normal", openPlan: false, ductBends: 0, cooktopWidthCm: 60 } as const;

describe("hoodNeed", () => {
  it("is volume times air changes, rounded up to 50", () => {
    const n = hoodNeed(base);
    expect(n.volumeM3).toBeCloseTo(31.2);
    expect(n.baseM3h).toBeCloseTo(312);
    expect(n.requiredM3h).toBe(350);
  });
  it("adds margin for an open kitchen and for duct bends", () => {
    expect(hoodNeed({ ...base, openPlan: true }).requiredM3h).toBe(400);
    expect(hoodNeed({ ...base, ductBends: 2 }).requiredM3h).toBe(350);
    expect(hoodNeed({ ...base, ductBends: 99 }).marginFactor).toBeCloseTo(1.2);
  });
  it("cooks harder, needs more", () => {
    expect(hoodNeed({ ...base, cooking: "heavy" }).requiredM3h).toBeGreaterThan(hoodNeed({ ...base, cooking: "light" }).requiredM3h);
  });
});

describe("matchingHoods", () => {
  const hoods = listAllProducts()
    .filter((p) => p.categorySlug === "hoods")
    .map((p) => ({ ...p, suction: suctionOf(p), widthCm: p.dimensions?.widthCm }));
  it("reads suction from the spec row", () => {
    expect(hoods.some((h) => suctionOf(h) !== undefined)).toBe(true);
  });
  it("keeps only strong, wide enough hoods", () => {
    const need = hoodNeed({ ...base, cooktopWidthCm: 90 });
    for (const h of matchingHoods(hoods, need)) {
      expect(h.suction).toBeGreaterThanOrEqual(need.requiredM3h);
      expect(h.widthCm).toBeGreaterThanOrEqual(90);
    }
  });
});
