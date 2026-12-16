import { describe, expect, it } from "vitest";
import { shouldLoadCinematicVideo } from "@/lib/cinematic-video";

describe("cinematic video loading preferences", () => {
  it("keeps the static hero when reduced motion is requested", () => {
    expect(shouldLoadCinematicVideo({ reducedMotion: true, saveData: false })).toBe(false);
  });

  it("keeps the static hero when data saving is enabled", () => {
    expect(shouldLoadCinematicVideo({ reducedMotion: false, saveData: true })).toBe(false);
  });

  it("avoids video downloads on 2G connections", () => {
    expect(shouldLoadCinematicVideo({ reducedMotion: false, saveData: false, effectiveType: "2g" })).toBe(false);
    expect(shouldLoadCinematicVideo({ reducedMotion: false, saveData: false, effectiveType: "slow-2g" })).toBe(false);
  });

  it("allows adaptive playback on a suitable connection", () => {
    expect(shouldLoadCinematicVideo({ reducedMotion: false, saveData: false, effectiveType: "4g" })).toBe(true);
  });
});
