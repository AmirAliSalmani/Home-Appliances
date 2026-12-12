import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { contrastRatio, forbiddenPairResults, requiredPairResults } from "./contrast";
import { resolveColor, tokens } from "./tokens";

describe("design tokens", () => {
  it("computes WCAG contrast correctly", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#14181B", "#F1F3F2")).toBeCloseTo(16.02, 1);
  });

  it("passes every required text and UI pairing", () => {
    const failing = requiredPairResults().filter((r) => !r.pass);
    expect(failing.map((r) => `${r.name}: ${r.ratio.toFixed(2)} < ${r.min}`)).toEqual([]);
  });

  it("keeps the documented forbidden pairs genuinely below the text threshold (so the rule is still needed)", () => {
    for (const r of forbiddenPairResults()) expect(r.ratio, r.name).toBeLessThan(4.5);
  });

  it("resolves every semantic role to a real colour", () => {
    for (const [role, ref] of Object.entries(tokens.semantic)) {
      expect(() => resolveColor(ref), role).not.toThrow();
    }
  });

  it("keeps the generated stylesheet in step with tokens.json", () => {
    expect(() => execFileSync("node", ["scripts/build-tokens.mjs", "--check"], { stdio: "pipe" })).not.toThrow();
  });
});
