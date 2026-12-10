/** Pure logic for the number stepper, kept here so it can be tested without a browser. */
export type StepperLimits = { min?: number; max?: number; step: number };

const digitMap: Record<string, string> = { "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9", "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9", "٫": ".", "٬": "" };

/** Accepts Persian and Arabic digits and the Persian decimal point, returns a number or null. */
export function parseNumberInput(raw: string): number | null {
  const ascii = raw.replace(/[۰-۹٠-٩٫٬]/g, (c) => digitMap[c] ?? c).trim();
  if (ascii === "" || !/^-?\d*\.?\d+$/.test(ascii)) return null;
  const n = Number(ascii);
  return Number.isFinite(n) ? n : null;
}

export function clamp(value: number, { min, max }: Pick<StepperLimits, "min" | "max">): number {
  if (min !== undefined && value < min) return min;
  if (max !== undefined && value > max) return max;
  return value;
}

/** Moves by one step in a direction and respects the limits. Avoids float noise such as 0.1 + 0.2. */
export function stepValue(value: number, direction: 1 | -1, limits: StepperLimits): number {
  const decimals = (String(limits.step).split(".")[1] ?? "").length;
  const next = Number((value + direction * limits.step).toFixed(decimals));
  return clamp(next, limits);
}
