import { describe, expect, it } from "vitest";
import {
  computeStrengths,
  computeWeaknesses,
  type AttributeMap,
} from "@/lib/build-analysis";

const all = (v: number): AttributeMap => ({
  shooting: v, mid_range: v, finishing: v, dunk: v, passing: v,
  ball_handle: v, perimeter_defense: v, interior_defense: v, block: v,
  rebound: v, speed: v, strength: v, clutch: v,
});

describe("computeStrengths", () => {
  it("returns empty for a mid build (no elite tools)", () => {
    expect(computeStrengths(all(70))).toEqual([]);
  });

  it("includes only attrs >= 80, best-first", () => {
    const attrs = { ...all(50), shooting: 92, dunk: 85, speed: 81, clutch: 80 };
    const s = computeStrengths(attrs);
    expect(s.map((p) => p.key)).toEqual(["shooting", "dunk", "speed", "clutch"]);
    expect(s[0].value).toBe(92);
  });

  it("caps at 4 and treats 79 as not elite", () => {
    const attrs = { ...all(79), shooting: 99, dunk: 99, speed: 99, clutch: 99, passing: 99 };
    expect(computeStrengths(attrs)).toHaveLength(4);
  });
});

describe("computeWeaknesses", () => {
  it("returns empty for an all-round build", () => {
    expect(computeWeaknesses(all(70))).toEqual([]);
  });

  it("includes only attrs <= 60, worst-first", () => {
    const attrs = { ...all(90), block: 30, interior_defense: 45, strength: 60 };
    const w = computeWeaknesses(attrs);
    expect(w.map((p) => p.key)).toEqual(["block", "interior_defense", "strength"]);
  });

  it("treats 61 as not a weakness", () => {
    expect(computeWeaknesses({ ...all(90), rebound: 61 })).toEqual([]);
  });
});
