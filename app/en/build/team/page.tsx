"use client";

import { useEffect, useMemo, useState, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { HISTORIC_TEAMS, type HistoricTeam, type LegendaryPlayer, type PlayerSkill } from "@/data/teams";
import { ATTRIBUTES, type Attribute } from "@/data/legends";
import { Trophy, Star, EyeOff, Lock, RefreshCw, Zap, Flame, Target } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import SoundToggle from "@/components/ui/SoundToggle";
import { playDraftComplete, playPick, playSpinTick, playSteal, playTeamLand } from "@/lib/sound";

// Per-session random seed (URL ?seed= still wins, e.g. shared challenges).
// useState initializer keeps it stable across renders and matches the
// PresetBuilder pattern. A previous hardcoded daily constant made every
// no-seed visitor generate the same player ("Slate Reign" clones).
function useSessionSeed(): number {
  const [seed] = useState(() => Math.floor(Math.random() * 1000000) + 1);
  return seed;
}
const TOTAL_ROUNDS = 13;
const TOTAL_FRAMES = 20;
const SPIN_INTERVAL_MS = 55;

const ATTRIBUTE_LABELS: Record<Attribute, string> = {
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

interface StolenSkill extends PlayerSkill {
  player: LegendaryPlayer;
  team: HistoricTeam;
}

function deterministicIndex(seed: number, position: string, length: number, salt = ""): number {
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

function generateBaseAttributes(seed: number): Record<Attribute, number> {
  const base: Record<Attribute, number> = {
    shooting: 75, mid_range: 75, finishing: 75, dunk: 75, passing: 75,
    ball_handle: 75, perimeter_defense: 75, interior_defense: 75, block: 75,
    rebound: 75, speed: 75, strength: 75, clutch: 75,
  };
  (Object.keys(base) as Attribute[]).forEach((attr) => {
    const offset = deterministicIndex(seed, attr, 20, "base");
    base[attr] = 65 + offset;
  });
  return base;
}

function playerOvr(player: LegendaryPlayer): number {
  return Math.round(player.skills.reduce((sum, s) => sum + s.value, 0) / player.skills.length);
}

function teamLogoPath(team: HistoricTeam): string {
  return `/images/team-logos/${team.teamShortName.toLowerCase()}.png`;
}

function rarityColor(rarity: string): string {
  return rarity === "legendary" ? "#F2CA50" : rarity === "epic" ? "#6CB9FF" : "#A8A8B3";
}

function CustomRadar({ data }: { data: { attribute: string; value: number }[] }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 90;
  const angleFor = (i: number) => (Math.PI * 2 * i) / data.length - Math.PI / 2;
  const pt = (i: number, v: number) => {
    const a = angleFor(i);
    const r = (v / 100) * radius;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const dataPath = data.length >= 3
    ? data.map((d, i) => `${i === 0 ? "M" : "L"} ${pt(i, d.value).join(" ")}`).join(" ") + " Z"
    : "";
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
      {/* Spider web grid - 5 layers */}
      {[20, 40, 60, 80, 100].map((v) => (
        <polygon
          key={v}
          points={data.map((_, i) => pt(i, v).join(",")).join(" ")}
          fill={v === 100 ? "rgba(255,255,255,0.03)" : "none"}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={v === 100 ? 1.5 : 0.8}
        />
      ))}
      {/* Axis lines */}
      {data.map((_, i) => {
        const [x2, y2] = pt(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x2} y2={y2} stroke="rgba(255,255,255,0.08)" strokeWidth={0.5} />;
      })}
      {/* Data polygon - cyan glow */}
      {dataPath && (
        <>
          <path d={dataPath} fill="rgba(0,180,200,0.08)" stroke="none" />
          <path d={dataPath} fill="none" stroke="rgba(0,200,220,0.7)" strokeWidth={1.5} />
        </>
      )}
      {/* Data points */}
      {data.map((d, i) => {
        const [x, y] = pt(i, d.value);
        return d.value > 0 ? (
          <g key={d.attribute}>
            <circle cx={x} cy={y} r={4} fill="rgba(0,200,220,0.2)" />
            <circle cx={x} cy={y} r={2} fill="rgba(0,220,240,0.9)" />
          </g>
        ) : null;
      })}
      {/* Labels */}
      {data.map((d, i) => {
        const [x, y] = pt(i, 100);
        const a = angleFor(i);
        return (
          <text
            key={d.attribute}
            x={x + 14 * Math.cos(a)}
            y={y + 14 * Math.sin(a)}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(255,255,255,0.6)"
            fontSize={8}
            fontWeight={600}
            fontFamily="var(--font-space-grotesk)"
          >
            {d.attribute}
          </text>
        );
      })}
    </svg>
  );
}

export default function TeamPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B12]" />}>
      <TeamPageInner />
    </Suspense>
  );
}

function TeamPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "classic";
  const seedParam = parseInt(searchParams.get("seed") || "0", 10);
  const challengeId = searchParams.get("challenge"); // Challenge ID from URL
  const sessionSeed = useSessionSeed();
  const seed = seedParam || sessionSeed;
  const isChaos = mode === "chaos";
  const [chaosRules, setChaosRules] = useState<{ locked: Attribute[]; blindRound: number } | null>(null);
  const startedRef = useRef(false);

  const pool = useMemo(() => HISTORIC_TEAMS, []);
  const [state, setState] = useState<"draw" | "player" | "skill" | "completed">("draw");
  const [selectedTeam, setSelectedTeam] = useState<HistoricTeam | null>(null);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState<LegendaryPlayer | null>(null);
  const [history, setHistory] = useState<StolenSkill[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [teamResetsLeft, setTeamResetsLeft] = useState(3);
  const [acquiredSkill, setAcquiredSkill] = useState<PlayerSkill | null>(null);
  const [stolenSkillKeys, setStolenSkillKeys] = useState<Set<string>>(new Set());
  const [teamLocked, setTeamLocked] = useState(false);
  const [drawnTeamIds, setDrawnTeamIds] = useState<Set<string>>(new Set());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stealingRef = useRef(false);

  const skillKey = (skill: PlayerSkill) => skill.attribute;

  // Chaos mode: two random attributes locked for the whole draft, plus one
  // random "gamble" round where names & values are hidden (blind pick).
  useEffect(() => {
    if (!isChaos) return;
    const shuffled = [...ATTRIBUTES].sort(() => Math.random() - 0.5);
    setChaosRules({
      locked: shuffled.slice(0, 2),
      blindRound: Math.floor(Math.random() * (TOTAL_ROUNDS - 2)),
    });
  }, [isChaos]);

  const chaosLockedAttrs = useMemo(() => new Set<Attribute>(chaosRules?.locked ?? []), [chaosRules]);
  const totalRounds = TOTAL_ROUNDS - (isChaos ? chaosLockedAttrs.size : 0);
  const isGambleRound = isChaos && chaosRules !== null && history.length === chaosRules.blindRound;
  const showNames = mode !== "blind" && !isGambleRound;

  const lastDrawnRef = useRef<string>("");

  const startSpin = () => {
    if (isSpinning) return;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsSpinning(true);
    setState("draw");
    setSelectedPlayer(null);
    setAcquiredSkill(null);

    // Filter out already-drawn teams; fall back to full pool if all drawn
    const availablePool = pool.filter(t => !drawnTeamIds.has(t.id));
    const effectivePool = availablePool.length > 0 ? availablePool : pool;

    let frame = 0;
    // Use deterministic seed for challenge mode
    const useDeterministic = !!challengeId;
    let targetIndex = useDeterministic 
      ? Math.floor(((seed * 9301 + round * 49297 + 233280) % 10000) / 10000 * effectivePool.length)
      : Math.floor(Math.random() * effectivePool.length);
    
    if (!useDeterministic && effectivePool.length > 1) {
      while (effectivePool[targetIndex]?.id === lastDrawnRef.current && effectivePool.length > 1) {
        targetIndex = Math.floor(Math.random() * effectivePool.length);
      }
    }
    const drawnTeam = effectivePool[targetIndex];
    lastDrawnRef.current = drawnTeam?.id ?? "";
    // Map back to pool index for display animation
    const displayTarget = drawnTeam ? pool.findIndex(t => t.id === drawnTeam.id) : 0;
    setTeamLocked(true);
    intervalRef.current = setInterval(() => {
      frame += 1;
      const progress = frame / TOTAL_FRAMES;
      playSpinTick(progress);
      const speed = Math.max(1, Math.floor((1 - progress) * 6));
      setDisplayIndex((d) => (d + speed) % pool.length);
      if (frame >= TOTAL_FRAMES) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setDisplayIndex(displayTarget);
        setSelectedTeam(drawnTeam);
        setDrawnTeamIds(prev => {
          const next = new Set(prev);
          next.add(drawnTeam.id);
          return next;
        });
        setIsSpinning(false);
        playTeamLand();
        setTimeout(() => {
          setState("player");
        }, 600);
      }
    }, SPIN_INTERVAL_MS);
  };

  useEffect(() => {
    if (!startedRef.current) {
      startedRef.current = true;
      setTimeout(() => startSpin(), 0);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentAttributes = useMemo(() => {
    const attrs = generateBaseAttributes(seed);
    history.forEach((skill) => {
      attrs[skill.attribute] = Math.min(99, attrs[skill.attribute] + skill.bonus);
    });
    return attrs;
  }, [history, seed]);

  // Chaos drafts steal 11 skills (2 attributes locked), so normalize
  // the OVR ceiling by draft length to keep cross-mode balance.
  const ovrDenominator = (mode === "chaos" ? 11 : 13) * 10; // max skill bonus is 10; *12 capped classic OVR at ~82

  const overall = useMemo(() => {
    const totalBonus = history.reduce((sum, s) => sum + s.bonus, 0);
    return Math.max(0, Math.min(99, Math.round(totalBonus / ovrDenominator * 99)));
  }, [history]);

  // Track which attributes have been stolen
  const stolenAttrs = useMemo(() => new Set(history.map(s => s.attribute)), [history]);

  // Animated radar values — transition from 0 to target for each stolen attribute (bonus-only)
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});

  // Bonus per attribute from stolen skills
  const bonusPerAttr = useMemo(() => {
    const map: Record<string, number> = {};
    history.forEach((s) => {
      map[s.attribute] = (map[s.attribute] || 0) + s.bonus;
    });
    return map;
  }, [history]);

  useEffect(() => {
    const targets: Record<string, number> = {};
    ATTRIBUTES.forEach((attr) => {
      const bonus = bonusPerAttr[attr] || 0;
      targets[attr] = stolenAttrs.has(attr) ? Math.round(bonus / 16 * 120) : 0;
    });

    // Snapshot current values for animation start point
    const prevSnapshot: Record<string, number> = {};
    ATTRIBUTES.forEach((attr) => { prevSnapshot[attr] = animatedValues[attr] || 0; });

    // Animate in steps for smooth transition
    const steps = 12;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = Math.min(1, step / steps);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const frame: Record<string, number> = {};
      ATTRIBUTES.forEach((attr) => {
        frame[attr] = Math.round(prevSnapshot[attr] + (targets[attr] - prevSnapshot[attr]) * eased);
      });
      setAnimatedValues(frame);
      if (step >= steps) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [history.length, seed, bonusPerAttr]);

  const radarData = useMemo(() => {
    return ATTRIBUTES.map((attr) => ({
      attribute: ATTRIBUTE_LABELS[attr],
      fullMark: 100,
      value: Math.min(100, animatedValues[attr] ?? (stolenAttrs.has(attr) ? Math.round((bonusPerAttr[attr] || 0) / 16 * 120) : 0)),
    }));
  }, [animatedValues, bonusPerAttr, stolenAttrs]);

  const handleResetTeam = () => {
    if (teamResetsLeft > 0 && !isSpinning && !teamLocked) {
      setTeamResetsLeft((r) => r - 1);
      setSelectedTeam(null);
      setSelectedPlayer(null);
      setAcquiredSkill(null);
      setDisplayIndex(0);
      startSpin();
    }
  };

  const handleSelectPlayer = (player: LegendaryPlayer) => {
    playPick();
    setSelectedPlayer(player);
    setState("skill");
  };

  const handleStealSkill = (skill: PlayerSkill) => {
    if (!selectedTeam || !selectedPlayer || isSpinning || stealingRef.current) return;
    if (stolenSkillKeys.has(skillKey(skill))) return;
    if (chaosLockedAttrs.has(skill.attribute as Attribute)) return;
    stealingRef.current = true;
    playSteal();
    const key = skillKey(skill);
    const stolen: StolenSkill = { ...skill, player: selectedPlayer, team: selectedTeam };
    setAcquiredSkill(skill);
    setHistory((prev) => {
      if (prev.some((s) => s.attribute === skill.attribute)) return prev;
      return [...prev, stolen];
    });
    setStolenSkillKeys((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });

    setTimeout(() => {
      setHistory((currentHistory) => {
        const nextLength = currentHistory.length;
        if (nextLength < totalRounds) {
          setRound((r) => r + 1);
          setTeamLocked(false);
          setSelectedTeam(null);
          setSelectedPlayer(null);
          setAcquiredSkill(null);
          setDisplayIndex(0);
          setTimeout(() => {
            stealingRef.current = false;
            startSpin();
          }, 0);
        } else {
          stealingRef.current = false;
          playDraftComplete();
          setState("completed");
          trackEvent("draft_complete", { mode, team: selectedTeam?.teamName || "", rounds: totalRounds });
        }
        return currentHistory;
      });
    }, 800);
  };

  const handlePlayAgain = () => {
    trackEvent("rebuild_start", { mode, source: "draft_complete" });
    setHistory([]);
    setRound(0);
    setTeamResetsLeft(3);
    setSelectedTeam(null);
    setSelectedPlayer(null);
    setAcquiredSkill(null);
    setStolenSkillKeys(new Set());
    setDrawnTeamIds(new Set());
    stealingRef.current = false;
    startSpin();
  };

  const handlePreview = () => {
    const lastTeam = history[history.length - 1]?.team || selectedTeam;
    if (!lastTeam) return;
    const params = new URLSearchParams();
    params.set("mode", mode);
    params.set("team", lastTeam.id);
    params.set("position", "SG");
    params.set("seed", seed.toString());
    params.set("history", history.map((s) => s.id).join(","));
    if (challengeId) {
      params.set("challenge", challengeId);
    }
    router.push(`/en/build/preview?${params.toString()}`);
  };

  const team = selectedTeam || pool[displayIndex];
  const isDrawDone = selectedTeam && !isSpinning && state === "draw";

  const draftBoard = Array.from({ length: totalRounds }).map((_, i) => {
    const skill = history[i];
    if (skill) {
      return { filled: true, rarity: skill.rarity, attribute: skill.attribute } as const;
    }
    if (i < round) return { filled: false, active: true } as const;
    return { filled: false, active: false } as const;
  });

  return (
    <main className="bg-[#0B0B12] h-dvh text-white font-sans selection:bg-[#F2CA50]/30 flex flex-col">
      <header className="h-14 border-b border-white/8 bg-[#0B0B12] flex items-center justify-between px-6 lg:px-10 shrink-0">
        <div className="font-[family-name:var(--font-anton)] text-lg uppercase tracking-wider text-white">HooperVault</div>
        <div className="text-[10px] uppercase tracking-widest font-bold text-right leading-tight">
          <div className="text-[#F2CA50]">Round {Math.min(round, totalRounds)} / {totalRounds}</div>
          <h1 className="text-[#A8A8B3] font-bold">Build a Hooper: Steal Skills From NBA Legends</h1>
        </div>
        <div className="flex items-center gap-3">
        <div className="text-xs text-[#A8A8B3] uppercase tracking-wider">
          {challengeId ? (
            <div className="flex items-center gap-2">
              <Flame className="w-3.5 h-3.5 text-[#FF5E07]" />
              <span className="text-[#FF5E07] font-bold">Daily Challenge</span>
              <span className="text-[#A8A8B3]">Seed #{seed}</span>
            </div>
          ) : (
            mode === "chaos" ? "Chaos Draft" : mode === "blind" ? "Blind Draft" : "Classic Draft"
          )}
        </div>
        <SoundToggle />
        </div>
      </header>

      {/* Chaos Rules Banner */}
      {isChaos && chaosRules && (
        <div className="bg-[#FF5E07]/10 border-b border-[#FF5E07]/20 px-4 lg:px-6 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#FF5E07]">
            <Zap className="h-3.5 w-3.5" /> Chaos Rules
          </span>
          <span className="text-white/70">
            {chaosRules.locked.map((a) => ATTRIBUTE_LABELS[a]).join(" & ")} locked for the whole draft · Round {chaosRules.blindRound + 1} is a Gamble Round (pick blind)
          </span>
        </div>
      )}

      {/* Challenge Banner */}
      {challengeId && (
        <div className="bg-[#FF5E07]/10 border-b border-[#FF5E07]/20 px-6 py-2">
          <div className="flex items-center justify-center gap-3 text-sm">
            <Target className="w-4 h-4 text-[#FF5E07]" />
            <span className="text-[#FF5E07] font-bold">Daily Challenge Mode</span>
            <span className="text-[#A8A8B3]">•</span>
            <span className="text-[#A8A8B3]">Seed #{seed} • All players share the same draft pool</span>
          </div>
        </div>
      )}

      {state === "completed" && (
        <div className="absolute inset-x-0 top-14 bottom-0 z-30 flex items-center justify-center bg-[#0B0B12]/95 backdrop-blur-sm px-8">
          <div className="glass-card rounded-2xl p-10 md:p-14 text-center max-w-2xl w-full border border-[#F2CA50]/20">
            <div className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Build Complete</div>
            <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl uppercase tracking-wide mb-8">Legendary Build</h2>
            <div className="flex items-center justify-center gap-10 mb-10">
              <div className="text-center">
                <div className="text-[10px] uppercase tracking-wider text-[#A8A8B3] mb-1">Overall</div>
                <div className="font-[family-name:var(--font-space-grotesk)] text-7xl font-bold text-[#F2CA50]">{overall}</div>
              </div>
              <div className="text-left text-[#A8A8B3] text-sm">
                <div>{totalRounds} skills stolen</div>
                <div>from {history.length} legends</div>
                {challengeId && (
                  <div className="mt-2 text-[#FF5E07] font-bold">
                    Ready for 82-Game Simulation
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Button variant="outline" size="xl" onClick={handlePlayAgain}>Play Again</Button>
              <Button variant="secondary" size="xl" onClick={handlePreview}>
                {challengeId ? "Start Simulation" : "View Legacy Page"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 grid lg:grid-cols-[1fr_540px] min-h-0">
        {/* LEFT GAMEPLAY AREA */}
        <section className="relative p-4 lg:p-10 overflow-hidden flex flex-col min-h-0">
          <div className="flex-1 lg:h-full flex flex-col min-h-0 overflow-y-auto lg:overflow-visible">
          {/* STATE 01: DRAW TEAM */}
          {state === "draw" && (
            <div className="h-full flex flex-col">
              <div className="mb-3 lg:mb-6">
                <div className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-1 lg:mb-2">Round {Math.min(round, totalRounds)} / {totalRounds}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl lg:text-5xl uppercase tracking-wide">Draw Your Legendary Team</h2>
                <p className="text-[#A8A8B3] text-xs lg:text-sm mt-1">
                  {challengeId 
                    ? "Your journey starts with a legendary basketball era. Same seed, same pool."
                    : "Your journey starts with a legendary basketball era."
                  }
                </p>
              </div>

              <div className="flex-1 flex flex-col items-center lg:justify-center">
                {!isDrawDone ? (
                  <>
                    <div className="text-center mb-8">
                      <h2 className="font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide mb-2">Spinning...</h2>
                      <p className="text-[#A8A8B3] text-sm">{pool.length - drawnTeamIds.size} legendary teams remaining in pool</p>
                    </div>
                    <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-3 max-w-4xl w-full">
                      {pool.map((t) => {
                        const active = t.id === team.id;
                        const alreadyDrawn = drawnTeamIds.has(t.id);
                        return (
                          <div
                            key={t.id}
                            className={`rounded-xl p-3 border text-center transition-all ${
                              active ? "bg-[#FF5E07]/10 border-[#FF5E07] text-white scale-105" 
                              : alreadyDrawn ? "bg-[#111317] border-white/5 text-[#A8A8B3] opacity-30 line-through"
                              : "bg-[#111317] border-white/10 text-[#A8A8B3] opacity-60"
                            }`}
                          >
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold mx-auto mb-2 overflow-hidden bg-white/5 ${active ? "ring-2 ring-[#FF5E07]" : "opacity-60"}`}>
                              <img src={teamLogoPath(t)} alt={t.teamShortName} className="w-full h-full object-contain" />
                            </div>
                            <div className="text-[9px] uppercase tracking-wider truncate">{t.teamShortName}</div>
                            <div className="text-[8px] text-[#A8A8B3]">{t.season}</div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2CA50]/10 border border-[#F2CA50]/30 text-[#F2CA50] text-[10px] uppercase tracking-widest font-bold mb-4">
                      <Trophy className="h-3.5 w-3.5" />
                      Legendary Team Found
                    </div>
                    <div className="glass-card rounded-3xl p-10 border border-[#F2CA50]/30 shadow-[0_0_60px_rgba(242,202,80,0.15)] max-w-md mx-auto">
                      <div className="w-20 h-20 rounded-full bg-white/5 border border-[#F2CA50]/30 flex items-center justify-center mx-auto mb-4 overflow-hidden p-2">
                        <img src={teamLogoPath(selectedTeam!)} alt={selectedTeam!.teamShortName} className="w-full h-full object-contain" />
                      </div>
                      <div className="text-[#F2CA50] text-sm font-bold uppercase tracking-widest mb-1">{selectedTeam!.season}</div>
                      <h2 className="font-[family-name:var(--font-anton)] text-4xl uppercase tracking-wide mb-2">{selectedTeam!.teamName}</h2>
                      <p className="text-[#A8A8B3] text-sm mb-6">{selectedTeam!.note}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STATE 02: CHOOSE PLAYER */}
          {state === "player" && selectedTeam && (
            <div className="h-full flex flex-col">
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold">Round {Math.min(round, totalRounds)} / {totalRounds}</span>
                  <Button variant="outline" size="sm" onClick={handleResetTeam} disabled={teamResetsLeft === 0 || isSpinning}>
                    <RefreshCw className="h-3.5 w-3.5 mr-2" /> Reset Team · {teamResetsLeft} Left
                  </Button>
                </div>
                <div className="text-[#F2CA50] text-sm font-bold uppercase tracking-widest mb-1">{selectedTeam.season}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-3xl lg:text-4xl uppercase tracking-wide">Choose a Legend From {selectedTeam.teamName}</h2>
                <p className="text-[#A8A8B3] text-sm mt-1">Choose one legendary player to inherit a skill from.</p>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-4" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
                {selectedTeam.players.map((player) => {
                  const Icon = showNames ? Star : EyeOff;
                  const ovr = playerOvr(player);
                  return (
                    <button
                      key={player.id}
                      onClick={() => handleSelectPlayer(player)}
                      className="flex-shrink-0 rounded-xl border p-3 sm:p-4 min-w-[150px] sm:min-w-[170px] text-left transition-all bg-[#111317] border-white/10 hover:border-[#F2CA50]/40 hover:bg-[#F2CA50]/5 h-fit flex flex-col"
                    >
                      <div className="flex items-start gap-2.5 mb-3">
                        <div className="w-11 h-11 rounded-full bg-[#0B0B12] border border-white/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                          {showNames ? (
                            <img
                              src={player.avatarPath}
                              alt={player.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Icon className="h-5 w-5 text-[#F2CA50]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <div className="font-[family-name:var(--font-anton)] text-[11px] uppercase leading-tight line-clamp-1">{showNames ? player.fullName : "???"}</div>
                          <div className="text-[9px] text-[#A8A8B3] leading-tight line-clamp-1 mt-0.5">{showNames ? player.nickname : "Hidden Legend"}</div>
                        </div>
                      </div>
                      <div className="mt-auto flex items-center justify-between border-t border-white/8 pt-2 text-[9px] uppercase tracking-wider">
                        <span className="text-[#A8A8B3]">{player.position}</span>
                        <span className="text-[#F2CA50] font-bold">OVR {ovr}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-center h-full text-center">
                <p className="text-[#A8A8B3] text-sm hidden lg:block">Select a player card above to steal a skill.</p>
              </div>
            </div>
          )}

          {/* STATE 03: STEAL SKILL */}
          {state === "skill" && selectedTeam && selectedPlayer && (
            <div className="flex flex-col">
              <div className="mb-4">
                <div className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-2">Round {Math.min(round, totalRounds)} / {totalRounds}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-3xl lg:text-4xl uppercase tracking-wide">Steal a Skill From {showNames ? selectedPlayer.fullName : "???"}</h2>
                <p className="text-[#A8A8B3] text-sm mt-1">One skill per attribute. Stolen attributes stay locked.</p>
              </div>

              <div className="flex items-center gap-3 mb-4 p-3 bg-[#111317] rounded-xl border border-white/10">
                <div className="w-10 h-10 rounded-full bg-[#0B0B12] border border-[#F2CA50]/30 flex items-center justify-center overflow-hidden">
                  {showNames ? (
                    <img
                      src={selectedPlayer.avatarPath}
                      alt={selectedPlayer.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Star className="h-5 w-5 text-[#F2CA50]" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-[family-name:var(--font-anton)] text-sm uppercase">{showNames ? selectedPlayer.fullName : "???"}</div>
                  <div className="text-[10px] text-[#A8A8B3]">{showNames ? selectedPlayer.nickname : "Hidden Legend"}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-[#A8A8B3] uppercase">OVR</div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F2CA50]">{playerOvr(selectedPlayer)}</div>
                </div>
              </div>

{/* MOBILE: 2-column compact skill grid */}
              <div className="lg:hidden grid grid-cols-2 gap-2">
                {selectedPlayer.skills.map((skill) => {
                  const isChaosLocked = chaosLockedAttrs.has(skill.attribute as Attribute);
                  const isUsed = stolenSkillKeys.has(skillKey(skill)) || isChaosLocked;
                  const isAcquired = acquiredSkill?.id === skill.id;
                  const stolenIdx = history.findIndex((s) => s.attribute === skill.attribute);
                  return (
                    <button
                      key={skill.id}
                      onClick={() => handleStealSkill(skill)}
                      disabled={isUsed || isSpinning}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-all ${
                        isAcquired
                          ? "bg-[#F2CA50]/10 border-[#F2CA50]"
                          : isUsed
                          ? "bg-[#111317]/50 border-white/5 opacity-40 cursor-not-allowed"
                          : "bg-[#111317] border-white/10 active:border-[#F2CA50]/40 active:bg-[#F2CA50]/5"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">{ATTRIBUTE_LABELS[skill.attribute as Attribute]}</span>
                          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white">+{skill.bonus}</span>
                        </div>
                        <div className={`text-[10px] truncate ${isUsed ? "text-[#FF5E07]" : "text-[#A8A8B3]"}`}>
                          {isUsed && stolenIdx >= 0 ? `Stolen · R${stolenIdx + 1}` : isChaosLocked ? "Chaos Locked" : skill.name}
                        </div>
                      </div>
                      <span className={`text-[8px] px-1 py-0.5 rounded shrink-0 ${
                        skill.rarity === "legendary" ? "bg-[#F2CA50]/15 text-[#F2CA50]" :
                        skill.rarity === "epic" ? "bg-[#6CB9FF]/15 text-[#6CB9FF]" :
                        "bg-white/5 text-white/40"
                      }`}>{skill.rarity}</span>
                      {isUsed && <Lock className="h-3 w-3 text-[#A8A8B3] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* MOBILE: inline radar below skill list */}
              <div className="lg:hidden mt-3 flex items-center gap-3 p-3 bg-[#111317] rounded-xl border border-white/10">
                <div className="text-center shrink-0">
                  <div className="text-[8px] uppercase tracking-widest text-[#F2CA50]/50">OVR</div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F2CA50]">{overall}</div>
                </div>
                <div className="flex-1 max-w-[220px] mx-auto">
                  <CustomRadar data={radarData} />
                </div>
                <div className="text-center shrink-0">
                  <div className="text-[8px] uppercase tracking-widest text-white/30">Skills</div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white/80">{history.length}/{totalRounds}</div>
                </div>
              </div>
              {history.length > 0 && (
                <div className="lg:hidden flex flex-wrap gap-1 mt-2">
                  {history.map((s, i) => (
                    <span key={i} className={`text-[9px] px-1.5 py-0.5 rounded border ${
                      s.rarity === "legendary" ? "bg-[#F2CA50]/10 border-[#F2CA50]/30 text-[#F2CA50]" :
                      s.rarity === "epic" ? "bg-[#6CB9FF]/10 border-[#6CB9FF]/30 text-[#6CB9FF]" :
                      "bg-white/5 border-white/10 text-white/60"
                    }`}>{ATTRIBUTE_LABELS[s.attribute as Attribute]} +{s.bonus}</span>
                  ))}
                </div>
              )}

              {/* DESKTOP: card grid (original) */}
              <div className="hidden lg:grid grid-cols-3 gap-3">
                {selectedPlayer.skills.map((skill) => {
                  const isChaosLocked = chaosLockedAttrs.has(skill.attribute as Attribute);
                  const isUsed = stolenSkillKeys.has(skillKey(skill)) || isChaosLocked;
                  const isAcquired = acquiredSkill?.id === skill.id;
                  const stolenIdx = history.findIndex((s) => s.attribute === skill.attribute);
                  return (
                    <button
                      key={skill.id}
                      onClick={() => handleStealSkill(skill)}
                      disabled={isUsed || isSpinning}
                      className={`rounded-xl p-4 border text-left transition-all ${
                        isAcquired
                          ? "bg-[#F2CA50]/10 border-[#F2CA50] scale-105"
                          : isUsed
                          ? "bg-[#111317]/50 border-white/5 opacity-50 cursor-not-allowed"
                          : "bg-[#111317] border-white/10 hover:border-[#F2CA50]/40 hover:bg-[#F2CA50]/5"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">{skill.attribute}</span>
                        {isUsed && <Lock className="h-3 w-3 text-[#A8A8B3]" />}
                      </div>
                      <div className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">+{skill.bonus}</div>
                      <div className={`text-[10px] mt-1 ${isUsed ? "text-[#FF5E07]" : "text-[#A8A8B3]"}`}>
                        {isUsed && stolenIdx >= 0 ? `Stolen · R${stolenIdx + 1}` : isChaosLocked ? "Chaos Locked" : skill.name}
                      </div>
                      <div className="text-[9px] text-[#A8A8B3] mt-1 capitalize">{skill.rarity}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          </div>


        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden lg:flex flex-col border-l border-white/8 bg-[#111317]/50 p-6">
          {/* OVERALL - Top */}
          <div className="text-center mb-4">
            <div className="text-[10px] uppercase tracking-widest text-[#F2CA50]/60 font-bold mb-1">Overall</div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-7xl font-bold text-[#F2CA50]">{overall}</div>
          </div>

          {/* RADAR - Main Focus */}
          <div className="flex-1 flex items-center justify-center py-4">
            <div className="w-full max-w-[420px]">
              <CustomRadar data={radarData} />
            </div>
          </div>

          {/* DRAFT BOARD - Minimal */}
          {history.length > 0 && (
            <div className="mt-2">
              <div className="text-[9px] uppercase tracking-widest text-white/30 mb-2">Stolen Skills ({history.length}/{totalRounds})</div>
              <div className="flex flex-wrap gap-1">
                {history.map((skill, i) => (
                  <span
                    key={i}
                    className={`text-[9px] px-1.5 py-0.5 rounded border ${
                      skill.rarity === "legendary"
                        ? "bg-[#F2CA50]/10 border-[#F2CA50]/30 text-[#F2CA50]"
                        : skill.rarity === "epic"
                        ? "bg-[#6CB9FF]/10 border-[#6CB9FF]/30 text-[#6CB9FF]"
                        : "bg-white/5 border-white/10 text-white/60"
                    }`}
                  >
                    {ATTRIBUTE_LABELS[skill.attribute as Attribute]} +{skill.bonus}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

    </main>
  );
}
