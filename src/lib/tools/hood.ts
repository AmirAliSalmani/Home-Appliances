/**
 * "Which hood do I need?" Everything here is an estimate, and every step is returned so the page can show its working.
 *
 * Rule of thumb used by kitchen installers: a hood should be able to change the kitchen's air 8 to 12 times an hour.
 * Open kitchens and long ducts lose some of that, so we add margin for them.
 */
import type { Product } from "@/lib/catalog/types";
import { toLatinDigits } from "@/lib/persian";

export type Cooking = "light" | "normal" | "heavy";

export const AIR_CHANGES: Record<Cooking, number> = { light: 8, normal: 10, heavy: 12 };
export const OPEN_PLAN_FACTOR = 1.25;
export const BEND_FACTOR = 0.05;
export const MAX_BENDS = 4;

export interface HoodInput {
  lengthM: number;
  widthM: number;
  heightM: number;
  cooking: Cooking;
  openPlan: boolean;
  ductBends: number;
  cooktopWidthCm: number;
}

export interface HoodNeed {
  volumeM3: number;
  changesPerHour: number;
  baseM3h: number;
  /** Multiplier for open kitchens and duct bends, 1 when neither applies. */
  marginFactor: number;
  /** Rounded up to the next 50, what to look for on the label. */
  requiredM3h: number;
  /** The hood should be at least as wide as the cooktop. */
  minWidthCm: number;
}

export function hoodNeed(i: HoodInput): HoodNeed {
  const volumeM3 = i.lengthM * i.widthM * i.heightM;
  const changesPerHour = AIR_CHANGES[i.cooking];
  const baseM3h = volumeM3 * changesPerHour;
  const bends = Math.min(Math.max(Math.round(i.ductBends), 0), MAX_BENDS);
  const marginFactor = (i.openPlan ? OPEN_PLAN_FACTOR : 1) * (1 + bends * BEND_FACTOR);
  return {
    volumeM3,
    changesPerHour,
    baseM3h,
    marginFactor,
    requiredM3h: Math.ceil((baseM3h * marginFactor) / 50) * 50,
    minWidthCm: i.cooktopWidthCm,
  };
}

/** Reads a hood's suction from its "قدرت مکش" row, or undefined when the product has none. */
export function suctionOf(p: Product): number | undefined {
  const row = p.specs.find((s) => s.label === "قدرت مکش");
  const m = row && /\d+/.exec(toLatinDigits(row.value));
  return m ? Number(m[0]) : undefined;
}

export interface HoodLike {
  suction?: number;
  widthCm?: number;
  availability: Product["availability"];
  priceToman: number | null;
}

/** Hoods strong enough and wide enough, in stock first, then cheapest first. */
export function matchingHoods<T extends HoodLike>(hoods: T[], need: HoodNeed): T[] {
  return hoods
    .filter((h) => (h.suction ?? 0) >= need.requiredM3h && (h.widthCm ?? 0) >= need.minWidthCm)
    .sort((a, b) => Number(b.availability === "in-stock") - Number(a.availability === "in-stock") || (a.priceToman ?? Infinity) - (b.priceToman ?? Infinity));
}
