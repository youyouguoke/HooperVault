"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Dices, ChevronRight, RotateCcw, Lock } from "lucide-react";
import { HISTORIC_TEAMS, type HistoricTeam, type LegendaryPlayer, type PlayerSkill } from "@/data/teams";
import { playSpinTick, playTeamLand, playPick, playSteal } from "@/lib/sound";
import { trackEvent } from "@/lib/analytics";

const TOTAL_FRAMES = 20;
const SPIN_INTERVAL_MS = 55;
const SKILLS_SHOWN = 4;

const ATTR_SHORT: Record<string, string> = {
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

const UI = {
  kicker: { en: "Try the draft — no signup needed", "zh-CN": "试玩选秀 — 无需注册", fr: "Essayez la draft — sans inscription", de: "Probiere den Draft — keine Anmeldung nötig", es: "Prueba la draft — sin registro" },
  spin: { en: "Spin a Legendary Team", "zh-CN": "抽取传奇球队", fr: "Tirez une équipe légendaire", de: "Ziehe ein legendäres Team", es: "Tira un equipo legendario" },
  spinning: { en: "Spinning...", "zh-CN": "抽取中...", fr: "Tirage...", de: "Zieht...", es: "Tirando..." },
  pickPlayer: { en: "Pick a player", "zh-CN": "选择球员", fr: "Choisissez un joueur", de: "Wähle einen Spieler", es: "Elige un jugador" },
  stealHint: { en: "Steal 1 skill", "zh-CN": "偷取 1 项技能", fr: "Volez 1 skill", de: "Klaue 1 Skill", es: "Roba 1 Skill" },
  stolen: { en: "Skill Stolen!", "zh-CN": "技能偷取成功！", fr: "Skill volé !", de: "Skill geklaut!", es: "¡Skill robado!" },
  from: { en: "from", "zh-CN": "来自", fr: "de", de: "von", es: "de" },
  buildNow: { en: "Build Your Hooper", "zh-CN": "打造你的 Hooper", fr: "Buildez votre Hooper", de: "Baue deinen Hooper", es: "Buildea tu Hooper" },
  again: { en: "Spin Again", "zh-CN": "再抽一次", fr: "Tirer à nouveau", de: "Nochmal ziehen", es: "Tirar de nuevo" },
  teaser: { en: "Spin a team. Steal one skill. Then build the other 12.", "zh-CN": "抽一支球队，偷一项技能，再去集齐其余 12 项。", fr: "Tirez une équipe. Volez un skill. Puis buildez les 12 autres.", de: "Ziehe ein Team. Klaue einen Skill. Dann baue die anderen 12.", es: "Tira un equipo. Roba un Skill. Luego buildea los otros 12." },
  demoNote: { en: "Demo — your real draft has 13 rounds", "zh-CN": "演示 — 正式选秀共 13 轮", fr: "Démo — votre vraie draft compte 13 tours", de: "Demo — dein echter Draft hat 13 Runden", es: "Demo — tu draft real tiene 13 rondas" },
} as const;

function t(key: keyof typeof UI, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  return UI[key][lang];
}

type Stage = "idle" | "spinning" | "landed" | "stolen";

function topSkills(player: LegendaryPlayer): PlayerSkill[] {
  return [...player.skills].sort((a, b) => b.bonus - a.bonus).slice(0, SKILLS_SHOWN);
}

function rarityClasses(rarity: string): string {
  return rarity === "legendary"
    ? "bg-[#F2CA50]/15 text-[#F2CA50] border-[#F2CA50]/30"
    : rarity === "epic"
      ? "bg-[#6CB9FF]/15 text-[#6CB9FF] border-[#6CB9FF]/30"
      : "bg-white/5 text-[#A8A8B3] border-white/10";
}

function teamLogoPath(team: HistoricTeam): string {
  return `/images/team-logos/${team.teamShortName.toLowerCase()}.png`;
}

export function HeroPlayDemo({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [holding, setHolding] = useState(false);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [team, setTeam] = useState<HistoricTeam | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<LegendaryPlayer | null>(null);
  const [stolen, setStolen] = useState<{ skill: PlayerSkill; player: LegendaryPlayer } | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const landTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTeamRef = useRef<string>("");

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (landTimerRef.current) clearTimeout(landTimerRef.current);
    };
  }, []);

  // Preload all team logos while idle so the spin animation swaps images
  // from cache instead of flashing unloaded frames.
  useEffect(() => {
    if (stage !== "idle") return;
    for (const t of HISTORIC_TEAMS) {
      const img = new Image();
      img.src = teamLogoPath(t);
    }
  }, [stage]);

  const startSpin = () => {
    if (stage === "spinning") return;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setStage("spinning");
    setHolding(false);
    setTeam(null);
    setSelectedPlayer(null);
    setStolen(null);
    trackEvent("hero_demo_spin", { lang });

    let targetIndex = Math.floor(Math.random() * HISTORIC_TEAMS.length);
    while (HISTORIC_TEAMS.length > 1 && HISTORIC_TEAMS[targetIndex].id === lastTeamRef.current) {
      targetIndex = Math.floor(Math.random() * HISTORIC_TEAMS.length);
    }
    lastTeamRef.current = HISTORIC_TEAMS[targetIndex].id;
    const drawnTeam = HISTORIC_TEAMS[targetIndex];

    let frame = 0;
    intervalRef.current = setInterval(() => {
      frame += 1;
      const progress = frame / TOTAL_FRAMES;
      playSpinTick(progress);
      const speed = Math.max(1, Math.floor((1 - progress) * 6));
      setDisplayIndex((d) => (d + speed) % HISTORIC_TEAMS.length);
      if (frame >= TOTAL_FRAMES) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        // Land exactly on the drawn team, HOLD on its logo so the frame is
        // actually painted, then switch to the team card after a beat.
        setDisplayIndex(targetIndex);
        setHolding(true);
        playTeamLand();
        landTimerRef.current = setTimeout(() => {
          setHolding(false);
          setTeam(drawnTeam);
          setStage("landed");
        }, 900);
      }
    }, SPIN_INTERVAL_MS);
  };

  const pickPlayer = (player: LegendaryPlayer) => {
    playPick();
    setSelectedPlayer(player);
  };

  const stealSkill = (skill: PlayerSkill, player: LegendaryPlayer) => {
    playSteal();
    setStolen({ skill, player });
    setStage("stolen");
    trackEvent("hero_demo_steal", { skill_attribute: skill.attribute, lang });
  };

  const spinningTeam = HISTORIC_TEAMS[displayIndex];

  return (
    <div className="w-full max-w-md mx-auto glass-card rounded-2xl p-5 md:p-6 relative overflow-hidden">
      <div className="stadium-glow" />
      <div className="relative z-10">
        <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
          {t("kicker", lang)}
        </p>

        {stage === "idle" && (
          <div className="text-center py-4">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#F2CA50]/40 bg-[#F2CA50]/5">
              <Dices className="h-10 w-10 text-[#F2CA50]" />
            </div>
            <p className="text-sm text-[#A8A8B3] mb-5">{t("teaser", lang)}</p>
            <button
              onClick={startSpin}
              className="w-full rounded-xl bg-[#F5C542] px-6 py-3.5 text-base font-bold uppercase tracking-wide text-[#0B0B12] shadow-[0_4px_14px_rgba(245,197,66,0.25)] transition-all hover:bg-[#F5C542]/90 active:scale-[0.98]"
            >
              <span className="flex items-center justify-center gap-2">
                {t("spin", lang)} <Dices className="h-5 w-5" />
              </span>
            </button>
          </div>
        )}

        {stage === "spinning" && (
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-white/5 border border-[#F2CA50]/30 overflow-hidden p-3">
              <img
                src={teamLogoPath(spinningTeam)}
                alt={spinningTeam.teamShortName}
                className="h-full w-full object-contain"
              />
            </div>
            <p className={`text-xs uppercase tracking-widest ${holding ? "text-[#F2CA50] font-bold" : "text-[#A8A8B3]"}`}>
              {holding ? spinningTeam.teamName : t("spinning", lang)}
            </p>
          </div>
        )}

        {stage === "landed" && team && (
          <div>
            <div className="mb-3 rounded-xl border border-[#F2CA50]/30 bg-[#F2CA50]/5 px-4 py-3 text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-[#F2CA50]/30 overflow-hidden p-1.5">
                <img
                  src={teamLogoPath(team)}
                  alt={team.teamShortName}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="font-[family-name:var(--font-anton)] text-xl uppercase tracking-wide text-[#F2CA50]">
                {team.teamName}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                {team.teamShortName} · {team.season}
              </p>
            </div>
            <p className="mb-2 text-center text-[10px] uppercase tracking-widest text-[#A8A8B3]">
              {selectedPlayer ? t("stealHint", lang) : t("pickPlayer", lang)}
            </p>
            <div className="space-y-2">
              {team.players.map((player) => {
                const isSelected = selectedPlayer?.fullName === player.fullName;
                return (
                  <div
                    key={player.fullName}
                    className={`rounded-xl border p-3 transition-colors ${
                      isSelected
                        ? "border-[#F2CA50]/50 bg-[#F2CA50]/5"
                        : "border-white/8 bg-white/[0.02]"
                    }`}
                  >
                    <button
                      onClick={() => pickPlayer(player)}
                      className="flex w-full items-center gap-2.5 text-left"
                    >
                      <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border bg-[#0B0B12] ${isSelected ? "border-[#F2CA50]/50" : "border-white/10"}`}>
                        <img
                          src={player.avatarPath}
                          alt={player.fullName}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm font-bold ${isSelected ? "text-[#F2CA50]" : "text-white"}`}>
                          {player.fullName}
                        </span>
                        <span className="block text-[10px] text-[#A8A8B3]">{player.nickname}</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">
                        {isSelected ? "▾" : "▸"}
                      </span>
                    </button>
                    {isSelected && (
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        {topSkills(player).map((skill) => (
                          <button
                            key={skill.id}
                            onClick={() => stealSkill(skill, player)}
                            className={`rounded-lg border px-2.5 py-2 text-left transition-all hover:scale-[1.02] ${rarityClasses(skill.rarity)}`}
                          >
                            <span className="block text-[10px] uppercase tracking-wider opacity-80">
                              {ATTR_SHORT[skill.attribute] ?? skill.attribute}
                            </span>
                            <span className="block text-xs font-bold">
                              {skill.name} +{skill.bonus}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {stage === "stolen" && stolen && (
          <div className="py-2 text-center">
            <div className="mb-4 rounded-xl border border-[#F2CA50]/40 bg-[#F2CA50]/10 px-4 py-4">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#F2CA50]/40 bg-[#0B0B12]">
                <img
                  src={stolen.player.avatarPath}
                  alt={stolen.player.fullName}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-[#F2CA50]">
                {t("stolen", lang)}
              </p>
              <p className="mt-1 text-sm font-bold text-white">
                {stolen.skill.name} +{stolen.skill.bonus}
                <span className="ml-1 text-[10px] uppercase tracking-wider text-[#A8A8B3]">
                  ({ATTR_SHORT[stolen.skill.attribute] ?? stolen.skill.attribute})
                </span>
              </p>
              <p className="text-xs text-[#A8A8B3]">
                {t("from", lang)} {stolen.player.fullName}
              </p>
            </div>
            <Link
              href={`/${lang}/build/mode`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-6 py-3.5 text-base font-bold uppercase tracking-wide text-[#0B0B12] shadow-[0_4px_14px_rgba(245,197,66,0.25)] transition-all hover:bg-[#F5C542]/90 active:scale-[0.98]"
            >
              {t("buildNow", lang)} <ChevronRight className="h-5 w-5" />
            </Link>
            <button
              onClick={startSpin}
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-2.5 text-sm font-medium text-[#A8A8B3] transition-all hover:bg-white/5 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" /> {t("again", lang)}
            </button>
          </div>
        )}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10px] text-[#A8A8B3]/50">
          <Lock className="h-3 w-3" /> {t("demoNote", lang)}
        </p>
      </div>
    </div>
  );
}
