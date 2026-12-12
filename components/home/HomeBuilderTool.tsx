"use client";

import { useMemo, useState } from "react";
import { ChevronRight, RotateCcw, Share2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ShareModal } from "@/components/ui/ShareModal";
import { trackEvent } from "@/lib/analytics";
import {
  ATTRIBUTES,
  LEGENDS,
  POSITION_MODIFIERS,
  type Attribute,
  type Skill,
} from "@/data/legends";

const POSITIONS = ["PG", "SG", "SF", "PF", "C"] as const;

const ATTR_SHORT: Record<Attribute, string> = {
  shooting: "3PT",
  mid_range: "MID",
  finishing: "FIN",
  dunk: "DNK",
  passing: "PAS",
  ball_handle: "HAN",
  perimeter_defense: "PDEF",
  interior_defense: "IDEF",
  block: "BLK",
  rebound: "REB",
  speed: "SPD",
  strength: "STR",
  clutch: "CLU",
};

const SKILLS_BY_ATTR: Record<Attribute, Skill[]> = (() => {
  const map = {} as Record<Attribute, Skill[]>;
  for (const attr of ATTRIBUTES) map[attr] = [];
  for (const legend of LEGENDS) {
    for (const skill of legend.skills) {
      map[skill.attribute as Attribute].push(skill);
    }
  }
  for (const attr of ATTRIBUTES) {
    map[attr].sort((a, b) => b.bonus - a.bonus);
  }
  return map;
})();

const RARITY_CLASS: Record<string, string> = {
  legendary: "text-[#F2CA50]",
  epic: "text-purple-400",
  rare: "text-[#A8A8B3]",
};

function skillById(id: string): Skill | undefined {
  for (const legend of LEGENDS) {
    const found = legend.skills.find((s) => s.id === id);
    if (found) return found;
  }
  return undefined;
}

function archetypeFor(attrs: Record<Attribute, number>): string {
  const sorted = [...ATTRIBUTES].sort((a, b) => attrs[b] - attrs[a]);
  const top = sorted[0];
  const second = sorted[1];
  if (top === "shooting" || top === "mid_range") {
    return second === "perimeter_defense" ? "Two-Way Superstar" : "Splash Legend";
  }
  if (top === "passing" || top === "ball_handle") return "Floor General";
  if (top === "block" || top === "rebound" || top === "interior_defense") return "Rim Protector";
  if (top === "dunk" || top === "finishing" || top === "speed") return "Legendary Slasher";
  return "Versatile Wing";
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type SimResult = {
  playerName: string;
  overall: number;
  archetype: string;
  position: string;
  attributes: Record<string, number>;
  season: { wins: number; losses: number; ppg: number; rpg: number; apg: number };
  playoffs: {
    qualified: boolean;
    seed: number;
    champion: boolean;
    series: { round: string; opponent: string; wins: number; losses: number; result: string }[];
  };
  awards: string[];
  champion: boolean;
};

const FIRST_NAMES = ["Marcus", "Devon", "Jalen", "Andre", "Tyrese", "Kobe", "Zion", "Carmelo"];
const LAST_NAMES = ["Carter", "Hayes", "Brooks", "Whitfield", "Monroe", "Reeves", "Dawson", "Okafor"];
const TEAM_NAMES = ["Atlanta", "Boston", "Chicago", "Dallas", "Denver", "Houston", "Miami", "Phoenix"];
const ROUNDS = ["First Round", "Conference Semifinals", "Conference Finals", "NBA Finals"];

export function HomeBuilderTool() {
  const [position, setPosition] = useState<string>("SG");
  const [slots, setSlots] = useState<Partial<Record<Attribute, string>>>({});
  const [openAttr, setOpenAttr] = useState<Attribute | null>(null);
  const [result, setResult] = useState<SimResult | null>(null);
  const [shareOpen, setShareOpen] = useState(false);

  const filled = Object.keys(slots).length;
  const allFilled = filled === ATTRIBUTES.length;

  const attributes = useMemo(() => {
    const out = {} as Record<Attribute, number>;
    const mods = POSITION_MODIFIERS[position] || {};
    for (const attr of ATTRIBUTES) {
      const skill = slots[attr] ? skillById(slots[attr] as string) : undefined;
      const base = 68 + (skill?.bonus ?? 0) + (mods[attr] ?? 0);
      out[attr] = Math.max(0, Math.min(99, base));
    }
    return out;
  }, [slots, position]);

  const ovr = Math.round(
    ATTRIBUTES.reduce((sum, attr) => sum + attributes[attr], 0) / ATTRIBUTES.length
  );
  const archetype = archetypeFor(attributes);

  const pickSkill = (attr: Attribute, id: string) => {
    setSlots((s) => ({ ...s, [attr]: id }));
    setOpenAttr(null);
  };

  const autoFill = () => {
    const next: Partial<Record<Attribute, string>> = {};
    for (const attr of ATTRIBUTES) {
      const pool = SKILLS_BY_ATTR[attr];
      if (pool.length > 0) {
        next[attr] = pool[Math.floor(Math.random() * pool.length)].id;
      }
    }
    setSlots(next);
    setOpenAttr(null);
  };

  const reset = () => {
    setSlots({});
    setOpenAttr(null);
    setResult(null);
    setShareOpen(false);
  };

  const simulate = () => {
    if (!allFilled) return;
    const seed = hashSeed(ATTRIBUTES.map((a) => slots[a]).join(",") + position);
    const rng = mulberry32(seed);
    const strength = (ovr - 55) / 44; // 0..1
    const wins = Math.max(10, Math.min(70, Math.round(24 + strength * 44 + (rng() - 0.5) * 10)));
    const losses = 82 - wins;
    const scoring = (attributes.shooting + attributes.mid_range + attributes.finishing + attributes.dunk) / 4;
    const playmaking = (attributes.passing + attributes.ball_handle) / 2;
    const ppg = Math.round(10 + ((scoring - 60) / 39) * 22 + rng() * 3);
    const rpg = Math.round(3 + ((attributes.rebound - 60) / 39) * 9 + rng() * 2);
    const apg = Math.round(2 + ((playmaking - 60) / 39) * 9 + rng() * 2);
    const qualified = wins >= 42;
    const seedNum = qualified ? Math.max(1, Math.min(8, Math.round(9 - (wins - 40) / 4))) : 0;
    const champion = qualified && wins >= 52 && rng() < 0.35 + strength * 0.4;
    const series: SimResult["playoffs"]["series"] = [];
    if (qualified) {
      const roundsWon = champion ? 4 : Math.floor(rng() * 4);
      for (let i = 0; i < Math.min(roundsWon + (champion ? 0 : 1), 4); i++) {
        const won = i < roundsWon;
        series.push({
          round: ROUNDS[i],
          opponent: TEAM_NAMES[Math.floor(rng() * TEAM_NAMES.length)],
          wins: won ? 4 : Math.floor(rng() * 4),
          losses: won ? Math.floor(rng() * 4) : 4,
          result: won ? "W" : "L",
        });
      }
    }
    const awards: string[] = [];
    if (ovr >= 90 && ppg >= 27) awards.push("Scoring Champion");
    if (ovr >= 88) awards.push("All-Star");
    if (champion) awards.push(" Finals MVP".trim());
    const sim: SimResult = {
      playerName: `${FIRST_NAMES[seed % FIRST_NAMES.length]} "${archetype.split(" ")[0]}" ${LAST_NAMES[seed % LAST_NAMES.length]}`,
      overall: ovr,
      archetype,
      position,
      attributes: Object.fromEntries(ATTRIBUTES.map((a) => [a, attributes[a]])),
      season: { wins, losses, ppg, rpg, apg },
      playoffs: { qualified, seed: seedNum, champion, series },
      awards,
      champion,
    };
    setResult(sim);
    setShareOpen(true);
    trackEvent("home_builder_simulate", { position, archetype, ovr });
  };

  return (
    <div className="max-w-4xl mx-auto glass-card rounded-2xl p-5 md:p-8 relative overflow-hidden">
      <div className="stadium-glow" />
      <div className="relative z-10">
        {/* Position */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold">
            Step 1 · Pick a position
          </p>
          <div className="flex gap-2">
            {POSITIONS.map((pos) => (
              <button
                key={pos}
                onClick={() => setPosition(pos)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-bold transition-colors ${
                  position === pos
                    ? "border-[#F2CA50]/60 bg-[#F2CA50]/10 text-[#F2CA50]"
                    : "border-white/10 text-[#A8A8B3] hover:text-white hover:border-white/20"
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        {/* Skill slots */}
        <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
          Step 2 · Steal 13 legendary skills
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {ATTRIBUTES.map((attr) => {
            const skill = slots[attr] ? skillById(slots[attr] as string) : undefined;
            const isOpen = openAttr === attr;
            return (
              <div
                key={attr}
                className={`rounded-xl border p-3 transition-colors ${
                  isOpen ? "border-[#F2CA50]/60 bg-[#F2CA50]/5" : "border-white/8 bg-white/[0.03]"
                }`}
              >
                <div className="text-[9px] uppercase tracking-widest text-[#A8A8B3] mb-1">
                  {ATTR_SHORT[attr]}
                </div>
                {skill ? (
                  <>
                    <div className="text-sm font-bold text-white leading-tight">{skill.name}</div>
                    <div className={`text-xs mt-0.5 ${RARITY_CLASS[skill.rarity]}`}>
                      +{skill.bonus} · {attributes[attr]}
                    </div>
                    <button
                      onClick={() => setOpenAttr(isOpen ? null : attr)}
                      className="mt-1.5 text-[10px] uppercase tracking-wider text-[#F2CA50] hover:underline"
                    >
                      Change
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setOpenAttr(isOpen ? null : attr)}
                    className="w-full text-left text-xs text-[#A8A8B3] hover:text-white border border-dashed border-white/15 rounded-lg px-2 py-1.5 mt-0.5"
                  >
                    + Choose skill
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Skill picker */}
        {openAttr && (
          <div className="mt-4 rounded-xl border border-[#F2CA50]/30 bg-[#111317] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-[family-name:var(--font-anton)] text-sm uppercase tracking-wide text-white">
                {ATTR_SHORT[openAttr]} skills
              </h3>
              <button
                onClick={() => setOpenAttr(null)}
                className="text-xs text-[#A8A8B3] hover:text-white uppercase tracking-wider"
              >
                ✕
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
              {SKILLS_BY_ATTR[openAttr].map((sk) => {
                const selected = slots[openAttr] === sk.id;
                return (
                  <button
                    key={sk.id}
                    onClick={() => pickSkill(openAttr, sk.id)}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors ${
                      selected
                        ? "border-[#F2CA50]/60 bg-[#F2CA50]/10"
                        : "border-white/8 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-white truncate">{sk.name}</span>
                      <span className="block text-[11px] text-[#A8A8B3] truncate">{sk.description}</span>
                    </span>
                    <span className={`text-sm font-bold shrink-0 ${RARITY_CLASS[sk.rarity]}`}>
                      +{sk.bonus}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Result summary */}
        {result && (
          <div className="mt-5 rounded-xl border border-[#F2CA50]/40 bg-[#F2CA50]/10 px-4 py-4 text-center">
            <p className="font-[family-name:var(--font-anton)] text-xl uppercase tracking-wide text-[#F2CA50]">
              {result.playerName}
            </p>
            <p className="text-sm text-white mt-1">
              {result.overall} OVR · {result.position} · {result.archetype}
            </p>
            <p className="text-xs text-[#A8A8B3] mt-1">
              {result.season.wins}W-{result.season.losses}L · {result.season.ppg} PPG · {result.season.rpg} RPG ·{" "}
              {result.season.apg} APG
              {result.champion ? " · 🏆 NBA Champion" : result.playoffs.qualified ? " · Playoffs" : ""}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="text-sm text-[#A8A8B3] text-center sm:text-left">
            <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-white">{filled}</span>
            {" / "}
            {ATTRIBUTES.length} skills selected
            {filled > 0 && (
              <span className="ml-2 text-[#F2CA50] font-bold">
                · OVR ~{ovr} · {archetype}
              </span>
            )}
          </div>
          <div className="flex gap-2 sm:ml-auto">
            <Button onClick={autoFill} variant="outline" size="md">
              <span className="flex items-center gap-2">
                <Wand2 className="h-4 w-4" /> Auto-fill
              </span>
            </Button>
            <Button onClick={reset} variant="ghost" size="md" aria-label="Reset build">
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button onClick={simulate} disabled={!allFilled} variant="primary" size="md">
              <span className="flex items-center gap-2">
                Simulate Career <ChevronRight className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>

        {/* Share */}
        {result && (
          <div className="mt-3 text-center">
            <button
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors"
            >
              <Share2 className="h-4 w-4" /> Share this result
            </button>
          </div>
        )}

        <ShareModal
          open={shareOpen}
          onOpenChange={setShareOpen}
          playerName={result?.playerName ?? ""}
          overall={result?.overall ?? 0}
          archetype={result?.archetype ?? ""}
          position={result?.position}
          attributes={result?.attributes}
          stats={result ? { ppg: result.season.ppg, rpg: result.season.rpg, apg: result.season.apg } : undefined}
          season={result?.season}
          playoffs={result?.playoffs}
          awards={result?.awards}
          champion={result?.champion}
          shareUrl="/en"
          lang="en"
        />
      </div>
    </div>
  );
}
