import { describe, expect, it } from "vitest";
import { FIT_CATEGORIES } from "./fit";

describe("FIT_CATEGORIES", () => {
  it("does not offer a fit check for cooktops or hoods", () => {
    expect(FIT_CATEGORIES.cooktops).toBeUndefined();
    expect(FIT_CATEGORIES.hoods).toBeUndefined();
  });
  it("covers sinks and ovens", () => {
    expect(FIT_CATEGORIES.sinks).toBeDefined();
    expect(FIT_CATEGORIES.ovens).toBeDefined();
  });
});
