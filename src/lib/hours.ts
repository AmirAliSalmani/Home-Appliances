/**
 * Opening hours as data, so "open now" is computed, never typed by hand.
 * `closedDays` use JavaScript's numbering for the shop's local time (0 = Sunday ... 5 = Friday).
 */
export type OpeningRule = { closedDays: readonly number[]; opensAt: number; closesAt: number; timeZone: string };

/** Local weekday (0 to 6) and hour (0 to 23.99) of `date` in `timeZone`. */
function localParts(date: Date, timeZone: string): { day: number; hour: number } {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

export function isOpenNow(date: Date, rule: OpeningRule): boolean {
  const { day, hour } = localParts(date, rule.timeZone);
  if (rule.closedDays.includes(day)) return false;
  return hour >= rule.opensAt && hour < rule.closesAt;
}
