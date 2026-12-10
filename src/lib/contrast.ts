import { contrastPairs, resolveColor } from "./tokens";

/** WCAG 2.x relative luminance and contrast ratio. */
function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
  const f = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrastRatio(fgHex: string, bgHex: string): number {
  const [hi, lo] = [luminance(fgHex), luminance(bgHex)].sort((a, b) => b - a) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

export type PairResult = { name: string; fg: string; bg: string; ratio: number; min?: number; pass: boolean };

export function requiredPairResults(): PairResult[] {
  return contrastPairs.required.map((p) => {
    const ratio = contrastRatio(resolveColor(p.fg), resolveColor(p.bg));
    return { name: p.name, fg: p.fg, bg: p.bg, ratio, min: p.min, pass: ratio >= p.min };
  });
}

export function forbiddenPairResults(): PairResult[] {
  return contrastPairs.forbidden.map((p) => {
    const ratio = contrastRatio(resolveColor(p.fg), resolveColor(p.bg));
    return { name: p.name, fg: p.fg, bg: p.bg, ratio, pass: false };
  });
}
