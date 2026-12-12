import { describe, expect, it } from "vitest";
import { clamp, parseNumberInput, stepValue } from "./stepper";

describe("number stepper logic", () => {
  it("parses Persian, Arabic and ASCII digits", () => {
    expect(parseNumberInput("۱۲۰")).toBe(120);
    expect(parseNumberInput("٦٠")).toBe(60);
    expect(parseNumberInput("45.5")).toBe(45.5);
    expect(parseNumberInput("۴۵٫۵")).toBe(45.5);
    expect(parseNumberInput("۱٬۲۰۰")).toBe(1200);
  });

  it("rejects text and empty input", () => {
    expect(parseNumberInput("")).toBeNull();
    expect(parseNumberInput("abc")).toBeNull();
    expect(parseNumberInput("12abc")).toBeNull();
  });

  it("clamps to the limits", () => {
    expect(clamp(5, { min: 10, max: 20 })).toBe(10);
    expect(clamp(25, { min: 10, max: 20 })).toBe(20);
    expect(clamp(15, {})).toBe(15);
  });

  it("steps without float noise and stops at the limits", () => {
    expect(stepValue(0.1, 1, { step: 0.2 })).toBe(0.3);
    expect(stepValue(60, 1, { step: 5, max: 60 })).toBe(60);
    expect(stepValue(10, -1, { step: 5, min: 10 })).toBe(10);
    expect(stepValue(10, -1, { step: 5 })).toBe(5);
  });
});
