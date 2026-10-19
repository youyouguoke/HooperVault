import { describe, expect, it } from "vitest";
import {
  FIRST_NAMES,
  LAST_NAMES,
  deterministicIndex,
  generatePlayerName,
  generatePlayerNameParts,
} from "@/lib/seeded-names";

describe("deterministicIndex", () => {
  it("is deterministic for the same inputs", () => {
    expect(deterministicIndex(42, "SG", 49, "first")).toBe(
      deterministicIndex(42, "SG", 49, "first")
    );
  });

  it("stays within [0, length)", () => {
    for (const seed of [1, 7, 20260805, 987654321]) {
      for (const len of [1, 7, 49, 50, 1000]) {
        const v = deterministicIndex(seed, "PG", len, "first");
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThan(len);
      }
    }
  });

  it("differs by salt and position for the vast majority of seeds", () => {
    // A specific seed can collide (hash space), so assert the property
    // statistically rather than for one arbitrary seed.
    let distinct = 0;
    const total = 200;
    for (let seed = 0; seed < total; seed++) {
      const vals = new Set([
        deterministicIndex(seed, "SG", 50, "first"),
        deterministicIndex(seed, "SG", 50, "last"),
        deterministicIndex(seed, "PG", 50, "first"),
      ]);
      if (vals.size === 3) distinct++;
    }
    expect(distinct / total).toBeGreaterThan(0.5);
  });

  it("never returns negative (undefined-index guard)", () => {
    // Seeds that produced negative pre-Abs hashes historically.
    for (let seed = 0; seed < 500; seed++) {
      expect(deterministicIndex(seed, "C", 49, "first")).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("name generation", () => {
  it("draws only from the pools", () => {
    for (let seed = 0; seed < 300; seed++) {
      const { firstName, lastName } = generatePlayerNameParts(seed, "SF");
      expect(FIRST_NAMES).toContain(firstName);
      expect(LAST_NAMES).toContain(lastName);
    }
  });

  it("parts and string form agree", () => {
    const p = generatePlayerNameParts(20260805, "SG");
    expect(`${p.firstName} ${p.lastName}`).toBe(generatePlayerName(20260805, "SG"));
  });

  it("regression anchor: known seed/position pair (production-verified)", () => {
    // D1 rows created under seed 20260805 + SG are literally named
    // "Slate Reign" — if the list order or hash changes, previously saved
    // builds would render different names for the same seed.
    const p = generatePlayerNameParts(20260805, "SG");
    expect(p.firstName).toBe("Slate");
    expect(p.lastName).toBe("Reign");
  });

  it("default position is SG", () => {
    expect(generatePlayerName(1, "")).toBe(generatePlayerName(1, "SG"));
  });
});

describe("pools", () => {
  it("have no duplicates and no empty entries", () => {
    expect(new Set(FIRST_NAMES).size).toBe(FIRST_NAMES.length);
    expect(new Set(LAST_NAMES).size).toBe(LAST_NAMES.length);
    expect(FIRST_NAMES.every(Boolean)).toBe(true);
    expect(LAST_NAMES.every(Boolean)).toBe(true);
  });
});
