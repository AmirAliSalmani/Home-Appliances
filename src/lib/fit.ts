/**
 * "Will it fit?" logic. All sizes in centimetres.
 * Compares the product with the opening the customer measured, only on the dimensions they filled in.
 */
import type { Dimensions } from "@/lib/catalog/types";

export type Axis = "width" | "depth" | "height";
export type Verdict = "fits" | "tight" | "too-big" | "unknown";

export interface AxisResult {
  axis: Axis;
  product: number;
  opening: number;
  /** opening minus product; negative means the product is bigger. */
  clearance: number;
  verdict: Exclude<Verdict, "unknown">;
}

export interface FitResult {
  verdict: Verdict;
  axes: AxisResult[];
}

/** Less than this much spare space counts as a tight fit worth double-checking. */
export const TIGHT_CM = 1;

export function checkFit(product: Dimensions, opening: Partial<Record<Axis, number | undefined>>): FitResult {
  const sizes: Record<Axis, number> = { width: product.widthCm, depth: product.depthCm, height: product.heightCm };
  const axes: AxisResult[] = [];
  for (const axis of ["width", "depth", "height"] as Axis[]) {
    const o = opening[axis];
    if (o === undefined || !Number.isFinite(o) || o <= 0) continue;
    const clearance = Math.round((o - sizes[axis]) * 10) / 10;
    axes.push({ axis, product: sizes[axis], opening: o, clearance, verdict: clearance < 0 ? "too-big" : clearance < TIGHT_CM ? "tight" : "fits" });
  }
  if (axes.length === 0) return { verdict: "unknown", axes };
  const verdict = axes.some((a) => a.verdict === "too-big") ? "too-big" : axes.some((a) => a.verdict === "tight") ? "tight" : "fits";
  return { verdict, axes };
}

/** Accepts Persian or ASCII digits and a decimal point or Persian decimal separator. */
export function parseCm(input: string): number | undefined {
  const ascii = input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[٫,،]/g, ".")
    .trim();
  if (!/^\d+(\.\d+)?$/.test(ascii)) return undefined;
  const n = Number(ascii);
  return n > 0 && n < 1000 ? n : undefined;
}

/**
 * Categories where a "will it fit?" check is meaningful, and which axes to ask for.
 * Cooktops and hoods are excluded on purpose: their installation cut-out and clearances
 * differ from their outer size, so a simple comparison would mislead.
 */
export const FIT_CATEGORIES: Record<string, { title: string; axes: Partial<Record<Axis, string>> }> = {
  sinks: { title: "آیا در کابینت شما جا می‌شود؟", axes: { width: "عرض داخلی کابینت", depth: "عمق کابینت" } },
  ovens: { title: "آیا در محل نصب شما جا می‌شود؟", axes: { width: "عرض محل نصب", depth: "عمق محل نصب", height: "ارتفاع محل نصب" } },
};
