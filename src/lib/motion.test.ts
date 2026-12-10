import { describe, expect, it } from "vitest";
import { duration, motionAllowed } from "./motion";

describe("motion", () => {
  it("reads durations from the tokens", () => {
    expect(duration.state).toBe(200);
    expect(duration.scene).toBe(1400);
  });

  it("never allows decorative motion under reduced motion", () => {
    expect(motionAllowed({ reducedMotion: true })).toBe(false);
  });

  it("backs off on data saver and very low memory devices", () => {
    expect(motionAllowed({ reducedMotion: false, saveData: true })).toBe(false);
    expect(motionAllowed({ reducedMotion: false, deviceMemory: 0.5 })).toBe(false);
  });

  it("allows motion otherwise", () => {
    expect(motionAllowed({ reducedMotion: false })).toBe(true);
    expect(motionAllowed({ reducedMotion: false, deviceMemory: 4 })).toBe(true);
  });
});
