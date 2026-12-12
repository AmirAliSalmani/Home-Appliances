import { describe, expect, it } from "vitest";
import { isOpenNow, type OpeningRule } from "./hours";

const rule: OpeningRule = { closedDays: [5], opensAt: 9, closesAt: 19, timeZone: "Asia/Tehran" };
// Tehran is UTC+3:30 (no daylight saving since 2022).
const at = (iso: string) => new Date(iso);

describe("isOpenNow", () => {
  it("is open on a weekday during hours", () => {
    expect(isOpenNow(at("2026-12-09T08:30:00Z"), rule)).toBe(true); // Wednesday 12:00 Tehran
  });
  it("is closed before opening and at closing time", () => {
    expect(isOpenNow(at("2026-12-09T04:00:00Z"), rule)).toBe(false); // 07:30
    expect(isOpenNow(at("2026-12-09T15:30:00Z"), rule)).toBe(false); // 19:00 exactly
  });
  it("is closed all day on Friday", () => {
    expect(isOpenNow(at("2026-12-11T08:30:00Z"), rule)).toBe(false);
  });
  it("uses the shop's time zone, not the visitor's", () => {
    // 21:00 UTC Wednesday is already Thursday 00:30 in Tehran: closed.
    expect(isOpenNow(at("2026-12-09T21:00:00Z"), rule)).toBe(false);
  });
});
