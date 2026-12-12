import { describe, expect, it } from "vitest";
import { editDistance, fuzzyMatches, words } from "./fuzzy";

describe("fuzzy search", () => {
  it("splits on spaces and half-spaces and unifies letters and digits", () => {
    expect(words("سینک تک‌لگن ۸۰")).toEqual(["سینک", "تک", "لگن", "80"]);
    expect(words("سينک")).toEqual(["سینک"]);
  });

  it("measures edits and gives up early", () => {
    expect(editDistance("سینک", "سینگ", 2)).toBe(1);
    expect(editDistance("abc", "abcdefgh", 2)).toBe(3);
  });

  it("matches exact words and word starts", () => {
    expect(fuzzyMatches("سینک", "سینک دولگن توکار")).toBe(true);
    expect(fuzzyMatches("دولگ", "سینک دولگن توکار")).toBe(true);
  });

  it("forgives a typo in a longer word", () => {
    expect(fuzzyMatches("سینگ", "سینک دولگن توکار")).toBe(true);
    expect(fuzzyMatches("شومینای", "هود شومینه‌ای ۶۰")).toBe(true);
  });

  it("does not forgive short words, and needs every word", () => {
    expect(fuzzyMatches("فود", "هود مورب")).toBe(false);
    expect(fuzzyMatches("سینک اجاق", "سینک دولگن")).toBe(false);
  });
});
