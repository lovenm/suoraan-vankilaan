import { describe, expect, it } from "vitest";
import {
  bearingDegrees,
  distanceKm,
  findNearestPrison,
  formatDistance,
  nearestEquivalentDegrees,
  normalizeDegrees,
} from "./geo";
import { prisons } from "./prisons";

describe("geo utilities", () => {
  it("normalizes headings into a 0-360 range", () => {
    expect(normalizeDegrees(370)).toBe(10);
    expect(normalizeDegrees(-10)).toBe(350);
    expect(normalizeDegrees(720)).toBe(0);
  });

  it("finds the nearest equivalent angle across the 0 degree boundary", () => {
    expect(nearestEquivalentDegrees(359, 1)).toBe(361);
    expect(nearestEquivalentDegrees(1, 359)).toBe(-1);
    expect(nearestEquivalentDegrees(45, 90)).toBe(90);
  });

  it("calculates distance between Helsinki and Turku within a plausible range", () => {
    const helsinki = { latitude: 60.1699, longitude: 24.9384 };
    const turku = { latitude: 60.4518, longitude: 22.2666 };

    expect(distanceKm(helsinki, turku)).toBeGreaterThan(145);
    expect(distanceKm(helsinki, turku)).toBeLessThan(155);
  });

  it("calculates cardinal bearings", () => {
    const origin = { latitude: 60, longitude: 24 };

    expect(bearingDegrees(origin, { latitude: 61, longitude: 24 })).toBeCloseTo(
      0,
      0,
    );
    expect(bearingDegrees(origin, { latitude: 60, longitude: 25 })).toBeCloseTo(
      90,
      0,
    );
  });

  it("finds Suomenlinna as nearest from Suomenlinna", () => {
    const result = findNearestPrison(
      { latitude: 60.145, longitude: 24.988 },
      prisons,
    );

    expect(result.prison.id).toBe("suomenlinna");
    expect(result.distance).toBeLessThan(1);
  });

  it("formats short and long distances", () => {
    expect(formatDistance(0.42)).toBe("420 m");
    expect(formatDistance(1.234)).toBe("1.2 km");
    expect(formatDistance(12.3)).toBe("12 km");
  });
});
