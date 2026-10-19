/**
 * Rule-based build analysis for the Legacy (result) page.
 * All numbers come straight from the 13 final attributes — no estimates,
 * no fabricated flavor text. Thresholds are absolute (not position-relative)
 * so the same build always produces the same readout.
 */

export type AttributeKey =
  | "shooting"
  | "mid_range"
  | "finishing"
  | "dunk"
  | "passing"
  | "ball_handle"
  | "perimeter_defense"
  | "interior_defense"
  | "block"
  | "rebound"
  | "speed"
  | "strength"
  | "clutch";

export type AttributeMap = Record<AttributeKey, number>;

export const ATTRIBUTE_LABELS_EN: Record<AttributeKey, string> = {
  shooting: "Shooting",
  mid_range: "Mid-Range",
  finishing: "Finishing",
  dunk: "Dunk",
  passing: "Passing",
  ball_handle: "Handle",
  perimeter_defense: "Perimeter D",
  interior_defense: "Interior D",
  block: "Block",
  rebound: "Rebound",
  speed: "Speed",
  strength: "Strength",
  clutch: "Clutch",
};

export const ATTRIBUTE_LABELS_ZH: Record<AttributeKey, string> = {
  shooting: "三分",
  mid_range: "中投",
  finishing: "终结",
  dunk: "扣篮",
  passing: "传球",
  ball_handle: "运球",
  perimeter_defense: "外线防守",
  interior_defense: "内线防守",
  block: "盖帽",
  rebound: "篮板",
  speed: "速度",
  strength: "力量",
  clutch: "关键球",
};

export interface AttrPoint {
  key: AttributeKey;
  value: number;
}

const STRENGTH_THRESHOLD = 80;
const WEAKNESS_THRESHOLD = 60;
const MAX_LISTED = 4;

/** Attributes at or above 80 — elite tools. Sorted best-first, capped at 4. */
export function computeStrengths(attrs: AttributeMap): AttrPoint[] {
  return (Object.entries(attrs) as [AttributeKey, number][])
    .filter(([, v]) => v >= STRENGTH_THRESHOLD)
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_LISTED)
    .map(([key, value]) => ({ key, value }));
}

/** Attributes at or below 60 — exploitable holes. Sorted worst-first, capped at 4. */
export function computeWeaknesses(attrs: AttributeMap): AttrPoint[] {
  return (Object.entries(attrs) as [AttributeKey, number][])
    .filter(([, v]) => v <= WEAKNESS_THRESHOLD)
    .sort((a, b) => a[1] - b[1])
    .slice(0, MAX_LISTED)
    .map(([key, value]) => ({ key, value }));
}
