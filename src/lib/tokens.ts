import tokensJson from "../../docs/design-system/tokens.json";
import pairsJson from "../../docs/design-system/contrast-pairs.json";

/** Typed view of the design tokens. The JSON file is the single source of truth (see docs/design-system). */
export const tokens = tokensJson;
export const contrastPairs = pairsJson;

type Ramp = Record<string, string>;
const color = tokens.color as unknown as Record<string, string | Ramp>;

/** Resolves a reference such as "graphite.900" or "white" to a hex value. */
export function resolveColor(ref: string): string {
  if (ref === "white") return tokens.color.white;
  const [family, step] = ref.split(".");
  const ramp = color[family ?? ""];
  const value = typeof ramp === "object" && step ? ramp[step] : undefined;
  if (!value) throw new Error(`Unknown colour token: ${ref}`);
  return value;
}
