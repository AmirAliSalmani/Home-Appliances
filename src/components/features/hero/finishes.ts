/**
 * The six MDF finishes offered by the hero's picker. Colours are flat swatches for the illustration, not product photos.
 * The `slug` is what a future product filter will use (phase R7), so it must stay stable.
 */
export type Finish = { slug: string; name: string; color: string };

export const finishes: readonly Finish[] = [
  { slug: "white-matte", name: "سفید مات", color: "#e9e8e3" },
  { slug: "light-grey", name: "طوسی روشن", color: "#b4babd" },
  { slug: "graphite", name: "گرافیت", color: "#4b545a" },
  { slug: "black-matte", name: "مشکی مات", color: "#202426" },
  { slug: "oak", name: "بلوط روشن", color: "#c7a06a" },
  { slug: "walnut", name: "گردو", color: "#6d4b37" },
] as const;

export const FINISH_KEY = "ds:finish";

/** Reads a stored finish slug and returns its index, or 0 when it is missing or unknown. */
export function finishIndex(slug: string | null | undefined): number {
  const i = finishes.findIndex((f) => f.slug === slug);
  return i < 0 ? 0 : i;
}
