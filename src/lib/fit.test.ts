import { describe, expect, it } from "vitest";
import { checkFit, parseCm } from "./fit";

const sink = { widthCm: 80, depthCm: 50, heightCm: 20 };

describe("checkFit", () => {
  it("fits with comfortable clearance", () => {
    const r = checkFit(sink, { width: 90, depth: 60 });
    expect(r.verdict).toBe("fits");
    expect(r.axes[0]?.clearance).toBe(10);
  });
  it("is tight under one centimetre of spare space", () => {
    expect(checkFit(sink, { width: 80.5 }).verdict).toBe("tight");
    expect(checkFit(sink, { width: 80 }).verdict).toBe("tight");
  });
  it("is too big when any dimension is exceeded", () => {
    const r = checkFit(sink, { width: 90, depth: 45 });
    expect(r.verdict).toBe("too-big");
  });
  it("ignores empty or invalid fields", () => {
    expect(checkFit(sink, {}).verdict).toBe("unknown");
    expect(checkFit(sink, { width: Number.NaN }).verdict).toBe("unknown");
  });
});

describe("parseCm", () => {
  it("reads Persian digits and decimal separators", () => {
    expect(parseCm("۸۰")).toBe(80);
    expect(parseCm("۸۰٫۵")).toBe(80.5);
    expect(parseCm("60,5")).toBe(60.5);
  });
  it("rejects junk and out-of-range numbers", () => {
    expect(parseCm("abc")).toBeUndefined();
    expect(parseCm("0")).toBeUndefined();
    expect(parseCm("5000")).toBeUndefined();
    expect(parseCm("")).toBeUndefined();
  });
});
