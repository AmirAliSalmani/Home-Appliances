import { describe, expect, it } from "vitest";
import { parseVitalReport } from "./vitals";

const good = { name: "LCP", value: 1234.5678, rating: "good", path: "/product/x?utm=1", navigationType: "navigate" };

describe("parseVitalReport", () => {
  it("accepts a valid report and strips the query string", () => {
    expect(parseVitalReport(good)).toEqual({ name: "LCP", value: 1234.568, rating: "good", path: "/product/x", navigationType: "navigate" });
  });

  it("rejects unknown metrics, ratings and malformed values", () => {
    expect(parseVitalReport({ ...good, name: "FID" })).toBeNull();
    expect(parseVitalReport({ ...good, rating: "great" })).toBeNull();
    expect(parseVitalReport({ ...good, value: -1 })).toBeNull();
    expect(parseVitalReport({ ...good, value: Number.NaN })).toBeNull();
    expect(parseVitalReport({ ...good, value: 1e9 })).toBeNull();
    expect(parseVitalReport({ ...good, path: "https://evil.example" })).toBeNull();
    expect(parseVitalReport(null)).toBeNull();
    expect(parseVitalReport("LCP")).toBeNull();
  });
});
