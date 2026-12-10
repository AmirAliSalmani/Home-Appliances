import { describe, expect, it } from "vitest";
import { suggest } from "./suggest";

describe("suggest", () => {
  it("returns nothing for very short input", () => {
    expect(suggest("س")).toEqual([]);
  });
  it("finds categories and products, matching Arabic letter forms", () => {
    const r = suggest("سينک");
    expect(r.some((s) => s.type === "category")).toBe(true);
    expect(r.some((s) => s.type === "product")).toBe(true);
  });
  it("never returns more than the limit", () => {
    expect(suggest("سینک", 3).length).toBeLessThanOrEqual(3);
  });
});
