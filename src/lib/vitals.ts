export const VITAL_NAMES = ["LCP", "INP", "CLS", "FCP", "TTFB"] as const;
export type VitalName = (typeof VITAL_NAMES)[number];
export type VitalRating = "good" | "needs-improvement" | "poor";

export type VitalReport = {
  name: VitalName;
  value: number;
  rating: VitalRating;
  path: string;
  navigationType: string;
};

const RATINGS: VitalRating[] = ["good", "needs-improvement", "poor"];
/** Sane upper bounds (ms, or unitless for CLS) so a bad client cannot fill the file with nonsense. */
const MAX_VALUE = 120_000;

/** Validates a report coming from the browser. Returns null when anything looks wrong. */
export function parseVitalReport(input: unknown): VitalReport | null {
  if (typeof input !== "object" || input === null) return null;
  const r = input as Record<string, unknown>;
  const name = VITAL_NAMES.find((n) => n === r.name);
  const rating = RATINGS.find((x) => x === r.rating);
  if (!name || !rating) return null;
  if (typeof r.value !== "number" || !Number.isFinite(r.value) || r.value < 0 || r.value > MAX_VALUE) return null;
  if (typeof r.path !== "string" || !r.path.startsWith("/") || r.path.length > 200) return null;
  const navigationType = typeof r.navigationType === "string" ? r.navigationType.slice(0, 30) : "unknown";
  return { name, value: Math.round(r.value * 1000) / 1000, rating, path: r.path.split("?")[0] ?? "/", navigationType };
}
