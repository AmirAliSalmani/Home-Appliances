/**
 * The six MDF finishes shown on the home page's colour wall. Colours are flat swatches for the illustration, not product photos.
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
