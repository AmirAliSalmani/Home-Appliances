import { describe, expect, it } from "vitest";
import { pairs, palette } from "./brand";
import { contrastRatio, grade } from "./color";

describe("contrast helpers", () => {
  it("matches known WCAG values", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(contrastRatio("#777777", "#ffffff")).toBeGreaterThan(4.4);
    expect(contrastRatio("#777777", "#ffffff")).toBeLessThan(4.6);
  });
  it("grades ratios", () => {
    expect(grade(8)).toBe("AAA");
    expect(grade(5)).toBe("AA");
    expect(grade(3.2)).toBe("AA large");
    expect(grade(2)).toBe("fail");
  });
});

describe("brand palette accessibility", () => {
  for (const p of pairs) {
    it(`${p.name} passes WCAG AA`, () => {
      const ratio = contrastRatio(palette[p.fg], palette[p.bg]);
      expect(ratio, `${p.fg} on ${p.bg} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(p.large ? 3 : 4.5);
    });
  }
});
