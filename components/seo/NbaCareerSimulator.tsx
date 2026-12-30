"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Share2 } from "lucide-react";
import { ShareModal } from "@/components/ui/ShareModal";
import {
  ATTRIBUTES,
  LEGENDS,
  POSITION_MODIFIERS,
  type Attribute,
  type Skill,
} from "@/data/legends";
import { getSkillById } from "@/data/teams";
import {
  NBA_CAREER_SIMULATOR_LINKS,
  editHref,
  emptyResult,
  exampleCareer,
  examplePreset,
  examplePresetId,
  shareHref,
} from "@/data/nba-career-simulator";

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

const FIRST_NAMES = ["Marcus", "Devon", "Jalen", "Andre", "Tyrese", "Kobe", "Zion", "Carmelo"];
const LAST_NAMES = ["Carter", "Hayes", "Brooks", "Whitfield", "Monroe", "Reeves", "Dawson", "Okafor"];
const TEAM_NAMES = ["Atlanta", "Boston", "Chicago", "Dallas", "Denver", "Houston", "Miami", "Phoenix"];
const ROUNDS = ["First Round", "Conference Semifinals", "Conference Finals", "NBA Finals"];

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

const ATTRS_BY_LENGTH = [...ATTRIBUTES].sort((a, b) => b.length - a.length);

type CareerSeries = {
  round: string;
  opponent: string;
  wins: number;
  losses: number;
  result: "W" | "L";
};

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
    series: CareerSeries[];
  };
  awards: string[];
  champion: boolean;
};

function skillById(id: string): Skill | undefined {
  for (const legend of LEGENDS) {
    const found = legend.skills.find((skill) => skill.id === id);
    if (found) return found;
  }
  return undefined;
}

function teamSkill(id: string): { name?: string; bonus?: number; player?: { name?: string } } | undefined {
  try {
    return getSkillById(id) as { name?: string; bonus?: number; player?: { name?: string } } | undefined;
  } catch {
    return undefined;
  }
}

function bonusFor(id: string | undefined): number {
  if (!id) return 0;
  const legend = skillById(id);
  if (legend) return legend.bonus;
  const bonus = teamSkill(id)?.bonus;
  return typeof bonus === "number" ? bonus : 0;
}

function skillLabel(id: string): string {
  const legend = skillById(id);
  if (legend) return `${legend.name} (+${legend.bonus})`;
  const team = teamSkill(id);
  const name = team?.name || team?.player?.name;
  if (name && typeof team?.bonus === "number") return `${name} (+${team.bonus})`;
  if (name) return name;
  return id;
}

function attributeFromSkillId(id: string): Attribute | undefined {
  return ATTRS_BY_LENGTH.find((attr) => id.endsWith(attr));
}

function presetSlots(): Record<Attribute, string> {
  const next = {} as Record<Attribute, string>;
  examplePreset.skillIds.forEach((id, index) => {
    const attr = attributeFromSkillId(id) ?? ATTRIBUTES[index];
    if (attr) next[attr] = id;
  });
  for (const attr of ATTRIBUTES) {
    if (!next[attr]) {
      next[attr] = SKILLS_BY_ATTR[attr][0]?.id ?? "";
    }
  }
  return next;
}

function initialPosition(): string {
  return (POSITIONS as readonly string[]).includes(examplePreset.position)
    ? examplePreset.position
    : "SF";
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

function optionsFor(attr: Attribute, currentId: string): { id: string; label: string }[] {
  const options = SKILLS_BY_ATTR[attr].map((skill) => ({
    id: skill.id,
    label: `${skill.name} (+${skill.bonus})`,
  }));
  if (currentId && !options.some((option) => option.id === currentId)) {
    options.unshift({ id: currentId, label: skillLabel(currentId) });
  }
  return options;
}

function simulateCareer(input: {
  position: string;
  slots: Record<Attribute, string>;
  nameInput: string;
  attributes: Record<Attribute, number>;
  ovr: number;
  archetype: string;
}): SimResult {
  const { position, slots, nameInput, attributes, ovr, archetype } = input;
  const seed = hashSeed(ATTRIBUTES.map((attr) => slots[attr]).join(",") + position);
  const rng = mulberry32(seed);
  const strength = (ovr - 55) / 44;
  const wins = Math.max(10, Math.min(70, Math.round(24 + strength * 44 + (rng() - 0.5) * 10)));
  const losses = 82 - wins;
  const scoring =
    (attributes.shooting + attributes.mid_range + attributes.finishing + attributes.dunk) / 4;
  const playmaking = (attributes.passing + attributes.ball_handle) / 2;
  const ppg = Math.round(10 + ((scoring - 60) / 39) * 22 + rng() * 3);
  const rpg = Math.round(3 + ((attributes.rebound - 60) / 39) * 9 + rng() * 2);
  const apg = Math.round(2 + ((playmaking - 60) / 39) * 9 + rng() * 2);
  const qualified = wins >= 42;
  const seedNum = qualified ? Math.max(1, Math.min(8, Math.round(9 - (wins - 40) / 4))) : 0;
  const champion = qualified && wins >= 52 && rng() < 0.35 + strength * 0.4;
  const series: CareerSeries[] = [];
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
  if (champion) awards.push("Finals MVP");
  const generatedName = `${FIRST_NAMES[seed % FIRST_NAMES.length]} "${archetype.split(" ")[0]}" ${LAST_NAMES[seed % LAST_NAMES.length]}`;
  return {
    playerName: nameInput.trim() || generatedName,
    overall: ovr,
    archetype,
    position,
    attributes: Object.fromEntries(ATTRIBUTES.map((attr) => [attr, attributes[attr]])),
    season: { wins, losses, ppg, rpg, apg },
    playoffs: { qualified, seed: seedNum, champion, series },
    awards,
    champion,
  };
}

function SkillFields({
  slots,
  onChange,
}: {
  slots: Record<Attribute, string>;
  onChange: (attr: Attribute, id: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {ATTRIBUTES.map((attr) => (
        <label key={attr} htmlFor={`career-skill-${attr}`} className="block text-left">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-[#A8A8B3]">
            {ATTR_SHORT[attr]}
          </span>
          <select
            id={`career-skill-${attr}`}
            name={attr}
            value={slots[attr]}
            onChange={(event) => onChange(attr, event.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#1a1c20] px-3 py-2.5 text-base text-white outline-none focus:border-[#F2CA50]"
          >
            {optionsFor(attr, slots[attr]).map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

export function NbaCareerSimulator() {
  const [position, setPosition] = useState(initialPosition);
  const [slots, setSlots] = useState<Record<Attribute, string>>(presetSlots);
  const [playerName, setPlayerName] = useState(exampleCareer.label);
  const [result, setResult] = useState<SimResult | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const attributes = useMemo(() => {
    const out = {} as Record<Attribute, number>;
    const mods =
      (POSITION_MODIFIERS as Record<string, Partial<Record<Attribute, number>>>)[position] || {};
    for (const attr of ATTRIBUTES) {
      const base = 68 + bonusFor(slots[attr]) + (mods[attr] ?? 0);
      out[attr] = Math.max(0, Math.min(99, base));
    }
    return out;
  }, [slots, position]);

  const ovr = Math.round(ATTRIBUTES.reduce((sum, attr) => sum + attributes[attr], 0) / ATTRIBUTES.length);
  const archetype = archetypeFor(attributes);

  useEffect(() => {
    if (!result) return;
    resultRef.current?.scrollIntoView({ block: "nearest" });
  }, [result]);

  function runCareer() {
    setShareOpen(false);
    setResult(
      simulateCareer({
        position,
        slots,
        nameInput: playerName,
        attributes,
        ovr,
        archetype,
      }),
    );
  }

  function resetExample() {
    setSlots(presetSlots());
    setPosition(initialPosition());
    setPlayerName(exampleCareer.label);
    setResult(null);
    setShareOpen(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCareer();
  }

  return (
    <div className="mx-auto max-w-5xl">
      <form
        id="career-tool"
        className="glass-card rounded-xl p-3 md:p-6"
        onSubmit={onSubmit}
        noValidate
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <label
              htmlFor="career-player-name"
              className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-[#A8A8B3]"
            >
              Player name
            </label>
            <input
              id="career-player-name"
              name="playerName"
              type="text"
              value={playerName}
              maxLength={48}
              autoComplete="off"
              onChange={(event) => setPlayerName(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#1a1c20] px-4 py-3 text-base text-white outline-none focus:border-[#F2CA50]"
            />
          </div>
          <fieldset className="min-w-0">
            <legend className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#A8A8B3]">
              Position
            </legend>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Position">
              {POSITIONS.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  aria-pressed={position === pos}
                  onClick={() => setPosition(pos)}
                  className={`rounded-lg border px-3 py-2 text-sm font-bold transition-colors ${
                    position === pos
                      ? "border-[#F2CA50]/60 bg-[#F2CA50]/10 text-[#F2CA50]"
                      : "border-white/10 text-[#A8A8B3] hover:border-white/20 hover:text-white"
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            type="submit"
            className="w-full rounded-lg bg-[#FF5E07] px-5 py-3 font-semibold text-white hover:bg-[#ff752b] sm:w-auto"
          >
            Run career
          </button>
        </div>
        <p className="mt-3 text-left text-sm leading-snug text-[#A8A8B3]">
          <span className="font-semibold text-white">{exampleCareer.label}</span>
          {" · "}
          {examplePresetId}
          {" · "}
          {position}
          {" · OVR "}
          {ovr}
          {" · "}
          {archetype}
        </p>
      </form>

      <div id="career-result" ref={resultRef} className="mt-4 scroll-mt-20" aria-live="polite">
        {result ? (
          <div className="rounded-xl border border-[#F2CA50]/40 bg-[#F2CA50]/10 px-4 py-5 text-center">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-[#F2CA50]">
              {result.playerName}
            </h2>
            <p id="career-record" className="mt-3 text-sm text-white">
              {result.playerName}: {result.overall} overall, {result.season.wins} wins, {result.season.losses}{" "}
              losses, {result.season.ppg} points, {result.season.rpg} rebounds, {result.season.apg} assists.
            </p>
            <p className="mt-2 text-sm text-white">
              {result.overall} OVR · {result.position} · {result.archetype}
            </p>
            <p className="mt-1 text-xs text-[#A8A8B3]">
              {result.champion
                ? "NBA champion"
                : result.playoffs.qualified
                  ? "Playoff career"
                  : "Regular-season career"}
              {". Same skills and the same position replay this record."}
            </p>
            {result.awards.length > 0 ? (
              <p className="mt-3 text-sm text-[#F2CA50]">{result.awards.join(" · ")}</p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2CA50] hover:underline"
              >
                <Share2 className="h-4 w-4" /> Share this result
              </button>
              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  setResult(null);
                }}
                className="rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-white hover:border-[#F2CA50]/40 hover:text-[#F2CA50]"
              >
                Change the example
              </button>
            </div>
          </div>
        ) : (
          <div id="career-example" className="glass-card rounded-xl p-4 md:p-6">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
              {emptyResult.heading}
            </h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-[#A8A8B3]">{emptyResult.body}</p>
            <p className="mt-3 text-sm text-white">
              <span className="font-semibold">{exampleCareer.label}</span>
              {" · "}
              <span className="font-semibold text-[#F2CA50]">{examplePresetId}</span>
            </p>
            <div className="mt-4">
              <SkillFields
                slots={slots}
                onChange={(attr, id) => setSlots((current) => ({ ...current, [attr]: id }))}
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#A8A8B3]">{exampleCareer.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={runCareer}
                className="rounded-lg bg-[#FF5E07] px-5 py-3 font-semibold text-white hover:bg-[#ff752b]"
              >
                Run this example
              </button>
              <button
                type="button"
                onClick={resetExample}
                className="rounded-lg border border-white/10 px-5 py-3 font-semibold text-white hover:border-[#F2CA50]/40 hover:text-[#F2CA50]"
              >
                Reset example
              </button>
              <Link
                href={editHref}
                className="inline-flex items-center rounded-lg border border-white/10 px-5 py-3 font-semibold text-[#F2CA50] hover:underline"
              >
                Edit preset
              </Link>
            </div>
          </div>
        )}
      </div>

      <nav aria-label="Related English pages" className="mt-6 text-sm">
        {NBA_CAREER_SIMULATOR_LINKS.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? <span className="mx-2 text-white/20">|</span> : null}
            <Link href={link.href} className="font-semibold text-[#F2CA50] hover:underline">
              {link.label}
            </Link>
          </span>
        ))}
      </nav>

      <ShareModal
        open={shareOpen}
        onOpenChange={setShareOpen}
        playerName={result?.playerName ?? playerName}
        overall={result?.overall ?? ovr}
        archetype={result?.archetype ?? archetype}
        position={result?.position ?? position}
        attributes={result?.attributes}
        stats={result ? { ppg: result.season.ppg, rpg: result.season.rpg, apg: result.season.apg } : undefined}
        season={result?.season}
        playoffs={result?.playoffs}
        awards={result?.awards}
        champion={result?.champion}
        shareUrl={shareHref}
        lang="en"
      />
    </div>
  );
}
