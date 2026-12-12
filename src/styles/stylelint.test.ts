import { readFileSync } from "node:fs";
import stylelint from "stylelint";
import { describe, expect, it } from "vitest";

const config = JSON.parse(readFileSync(".stylelintrc.json", "utf8"));
const lint = async (code: string) => (await stylelint.lint({ code, config, codeFilename: "src/components/x.css" })).results[0]?.warnings ?? [];

describe("CSS rules protect the design system", () => {
  it("rejects physical (non-RTL-safe) properties", async () => {
    const w = await lint(".ds-a { margin-left: 4px; }");
    expect(w.map((x) => x.rule)).toContain("property-disallowed-list");
  });

  it("rejects colour literals instead of tokens", async () => {
    const w = await lint(".ds-a { color: #14181b; }");
    expect(w.map((x) => x.rule)).toContain("declaration-property-value-disallowed-list");
  });

  it("rejects classes without the ds- prefix", async () => {
    const w = await lint(".card { display: block; }");
    expect(w.map((x) => x.rule)).toContain("selector-class-pattern");
  });

  it("accepts tokens and logical properties", async () => {
    expect(await lint(".ds-a { margin-inline-start: var(--ds-space-4); color: var(--ds-text-primary); }")).toEqual([]);
  });
});
