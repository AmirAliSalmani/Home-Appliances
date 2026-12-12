import { describe, expect, it } from "vitest";
import { addRecent, MAX_RECENT, parseRecent } from "./recent-searches";

describe("recent searches", () => {
  it("puts the newest first and does not repeat", () => {
    expect(addRecent(["a b", "c d"], "c d")).toEqual(["c d", "a b"]);
  });
  it("ignores very short text and keeps a short list", () => {
    expect(addRecent(["سینک"], "ه")).toEqual(["سینک"]);
    const many = Array.from({ length: 9 }, (_, i) => `کلمه ${i}`).reduce<string[]>((l, t) => addRecent(l, t), []);
    expect(many).toHaveLength(MAX_RECENT);
    expect(many[0]).toBe("کلمه 8");
  });
  it("survives broken storage", () => {
    expect(parseRecent("not json")).toEqual([]);
    expect(parseRecent('[1,"سینک",""]')).toEqual(["سینک"]);
    expect(parseRecent(null)).toEqual([]);
  });
});
