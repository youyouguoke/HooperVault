/**
 * Single source of truth for deterministic seed-based naming/indexing.
 *
 * Extracted from four previously divergent copies (en/zh build/preview,
 * HooperResult, en/zh build/team, en/simulate). Do not reintroduce local
 * copies — the 2026-10 "Slate Reign" clone incident was caused by edits
 * missing one of the copies.
 *
 * deterministicIndex is MurmurHash-style: same (seed, position, salt)
 * always yields the same index, so builds are reproducible from their seed.
 */

export function deterministicIndex(
  seed: number,
  position: string,
  length: number,
  salt = ""
): number {
  const combined = `${salt}${seed}:${position.toUpperCase()}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = ((hash << 5) - hash + combined.charCodeAt(i)) & 0xffffffff;
  }
  hash ^= hash >>> 16;
  hash = (hash * 0x85ebca6b) & 0xffffffff;
  hash ^= hash >>> 13;
  hash = (hash * 0xc2b2ae35) & 0xffffffff;
  hash ^= hash >>> 16;
  // JS % keeps the sign of the dividend, so a negative hash would index
  // arrays with a negative offset and yield `undefined`. Abs keeps all
  // previously positive results identical.
  return Math.abs(hash) % length;
}

export const FIRST_NAMES = [
  "Orion", "Jax", "Kai", "Mason", "Eli", "Titan", "Duke", "Cade", "Axel", "Blaze",
  "Ryder", "Knox", "Zane", "Crew", "Jett", "Rhett", "Kash", "Slate", "Vance", "Dray",
  "Tate", "Miles", "Leo", "Finn", "Kobe", "Kyrie", "Giannis", "Luka", "Jalen", "Zion",
  "Asher", "Beck", "Dash", "Enzo", "Felix", "Grey", "Huck", "Ira", "Jude", "Koa",
  "Lennox", "Milo", "Nico", "Otto", "Pax", "Quinn", "Remy", "Sage", "Tobe", "Wolf",
];

export const LAST_NAMES = [
  "Steele", "Vale", "Cross", "Knight", "Storm", "Frost", "Holt", "Reign", "Brooks", "Prime",
  "Blaze", "King", "Ward", "Dane", "Cruz", "Hale", "Stone", "Fox", "Graves", "Mercer",
  "Wright", "Young", "Carter", "Davis", "Evans", "Green", "Hall", "Lewis", "Morgan", "Parker",
  "Adams", "Baker", "Cooper", "Fisher", "Gray", "Hayes", "Ingram", "Jennings", "Kemp", "Lane",
  "Mason", "Newton", "Owens", "Perry", "Reed", "Sloan", "Tate", "Underwood", "Vaughn", "Wells",
];

/** "{First} {Last}" string form (HooperResult display usage). */
export function generatePlayerName(seed: number, position: string): string {
  const posKey = (position || "SG").toUpperCase();
  const first = FIRST_NAMES[deterministicIndex(seed, posKey, FIRST_NAMES.length, "first")];
  const last = LAST_NAMES[deterministicIndex(seed, posKey, LAST_NAMES.length, "last")];
  return `${first} ${last}`;
}

/** Split form for persistence (first_name / last_name columns). */
export function generatePlayerNameParts(
  seed: number,
  position: string
): { firstName: string; lastName: string } {
  const full = generatePlayerName(seed, position);
  const [firstName = "", lastName = ""] = full.split(" ");
  return { firstName, lastName };
}
