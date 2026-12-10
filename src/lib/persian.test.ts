import { describe, expect, it } from "vitest";
import { formatToman, normalizePersian, searchKey } from "./persian";

describe("normalizePersian", () => {
  it("maps Arabic yeh and kaf to Persian forms", () => {
    expect(normalizePersian("كابينت")).toBe("کابینت");
  });
  it("converts Persian and Arabic-Indic digits to ASCII", () => {
    expect(normalizePersian("سینک ۶۰ و ٧٥")).toBe("سینک 60 و 75");
  });
  it("removes tatweel and diacritics", () => {
    expect(normalizePersian("کـابینت")).toBe("کابینت");
  });
});

describe("searchKey", () => {
  it("treats half-space, space and no space as the same", () => {
    const a = searchKey("چای‌ساز");
    expect(searchKey("چای ساز")).toBe(a);
    expect(searchKey("چایساز")).toBe(a);
  });
  it("matches digits regardless of script", () => {
    expect(searchKey("هود ۹۰")).toBe(searchKey("هود 90"));
  });
  it("is case-insensitive for Latin text", () => {
    expect(searchKey("MDF")).toBe(searchKey("mdf"));
  });
});

describe("formatToman", () => {
  it("formats with Persian digits and the currency word", () => {
    expect(formatToman(12500000)).toContain("تومان");
    expect(formatToman(12500000)).toMatch(/[۰-۹]/);
  });
});
