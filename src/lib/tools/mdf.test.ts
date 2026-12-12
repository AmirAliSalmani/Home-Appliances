import { describe, expect, it } from "vitest";
import { planCuts } from "./mdf";

const SHEET = { widthCm: 204, heightCm: 280 };

describe("planCuts", () => {
  it("needs no sheet for no pieces", () => {
    const p = planCuts([], SHEET);
    expect(p.sheets).toHaveLength(0);
    expect(p.waste).toBe(0);
  });

  it("puts a few small pieces on one sheet and reports the waste", () => {
    const p = planCuts([{ label: "درب", widthCm: 40, heightCm: 70, qty: 4 }], SHEET);
    expect(p.sheets).toHaveLength(1);
    expect(p.sheets[0]!.placements).toHaveLength(4);
    expect(p.pieceAreaM2).toBeCloseTo(1.12, 2);
    expect(p.waste).toBeCloseTo(0.8, 1);
  });

  it("opens a second sheet when the first is full", () => {
    const p = planCuts([{ label: "پهن", widthCm: 204, heightCm: 139, qty: 3 }], SHEET);
    expect(p.sheets).toHaveLength(2);
  });

  it("keeps pieces inside the sheet and apart by the saw kerf", () => {
    const p = planCuts([{ label: "a", widthCm: 60, heightCm: 60, qty: 12 }], SHEET, { kerf: 0.3 });
    for (const s of p.sheets) {
      for (const a of s.placements) {
        expect(a.x + a.w).toBeLessThanOrEqual(204 + 1e-6);
        expect(a.y + a.h).toBeLessThanOrEqual(280 + 1e-6);
        for (const b of s.placements) {
          if (a === b) continue;
          const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
          expect(overlap).toBe(false);
        }
      }
    }
  });

  it("turns a piece to fit unless the grain is locked", () => {
    const piece = { label: "بلند", widthCm: 250, heightCm: 100, qty: 1 };
    expect(planCuts([piece], SHEET).sheets).toHaveLength(1);
    const locked = planCuts([piece], SHEET, { grainLocked: true });
    expect(locked.sheets).toHaveLength(0);
    expect(locked.tooBig).toHaveLength(1);
  });

  it("reports a piece bigger than the sheet", () => {
    const p = planCuts([{ label: "غول", widthCm: 300, heightCm: 300, qty: 1 }], SHEET);
    expect(p.tooBig).toHaveLength(1);
    expect(p.sheets).toHaveLength(0);
  });
});
