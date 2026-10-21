"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ChevronRight, Lock, RefreshCw, Dices } from "lucide-react";
import { Button } from "@/components/ui/Button";
import SoundToggle from "@/components/ui/SoundToggle";
import { trackEvent } from "@/lib/analytics";
import { playPick, playDraftComplete } from "@/lib/sound";
import { ATTRIBUTES, type Attribute } from "@/data/legends";
import {
  HISTORIC_TEAMS,
  getSkillById,
  type PlayerSkill,
  type LegendaryPlayer,
  type HistoricTeam,
} from "@/data/teams";
import { getPresetBySlug } from "@/data/build-presets";
import { getBuildBySlug, getArchetypeById } from "@/data/seo-content";

type ResolvedSkill = PlayerSkill & { player: LegendaryPlayer; team: HistoricTeam };

const ATTR_LABELS: Record<Attribute, { en: string; zh: string; fr: string; de: string; es: string }> = {
  shooting: { en: "3PT", zh: "三分", fr: "3PT", de: "3PT", es: "3PT" },
  mid_range: { en: "Mid", zh: "中投", fr: "Mid", de: "Mitteldistanz", es: "Media" },
  finishing: { en: "Finishing", zh: "终结", fr: "Finition", de: "Finishing", es: "Finalización" },
  dunk: { en: "Dunk", zh: "扣篮", fr: "Dunk", de: "Dunk", es: "Mate" },
  passing: { en: "Passing", zh: "传球", fr: "Passe", de: "Passen", es: "Pase" },
  ball_handle: { en: "Handle", zh: "控球", fr: "Dribble", de: "Handles", es: "Bote" },
  perimeter_defense: { en: "Perim D", zh: "外线防", fr: "Déf. ext.", de: "Perim-D", es: "Def. perim." },
  interior_defense: { en: "Interior D", zh: "内线防", fr: "Déf. int.", de: "Innen-D", es: "Def. interior" },
  block: { en: "Block", zh: "盖帽", fr: "Contre", de: "Block", es: "Tapón" },
  rebound: { en: "Rebound", zh: "篮板", fr: "Rebond", de: "Rebound", es: "Rebote" },
  speed: { en: "Speed", zh: "速度", fr: "Vitesse", de: "Tempo", es: "Velocidad" },
  strength: { en: "Strength", zh: "力量", fr: "Force", de: "Stärke", es: "Fuerza" },
  clutch: { en: "Clutch", zh: "关键球", fr: "Clutch", de: "Clutch", es: "Clutch" },
};

const UI = {
  presetLoaded: { en: "PRESET LOADED", zh: "预置已加载", fr: "PRÉRÉGLAGE CHARGÉ", de: "VOREINSTELLUNG GELADEN", es: "PRECONFIGURACIÓN CARGADA" },
  targetLoaded: { en: "TARGET ARCHETYPE", zh: "目标球风", fr: "ARCHÉTYPE CIBLE", de: "ZIEL-ARCHETYP", es: "ARQUETIPO OBJETIVO" },
  recommendedLoaded: { en: "recommended skills loaded. Customize anything before starting.", zh: "个推荐技能已加载，开赛前可以随意调整。", fr: "compétences recommandées chargées. Personnalisez tout avant de commencer.", de: "empfohlene Skills geladen. Passe vor dem Start alles nach Belieben an.", es: "habilidades recomendadas cargadas. Personaliza lo que quieras antes de empezar." },
  targetHint: { en: "Build your 13 skills toward this identity.", zh: "以这个球员身份为目标，亲手选择 13 项技能。", fr: "Construisez vos 13 compétences vers cette identité.", de: "Baue deine 13 Skills in Richtung dieser Identität.", es: "Construye tus 13 habilidades hacia esta identidad." },
  presetModified: { en: "Preset modified", zh: "已修改预置", fr: "Préréglage modifié", de: "Voreinstellung geändert", es: "Preconfiguración modificada" },
  chooseSkill: { en: "Choose skill", zh: "选择技能", fr: "Choisir une compétence", de: "Skill wählen", es: "Elegir habilidad" },
  change: { en: "Change", zh: "更换", fr: "Modifier", de: "Ändern", es: "Cambiar" },
  chaosLocked: { en: "Chaos Locked", zh: "混沌锁定", fr: "Verrouillé par le chaos", de: "Chaos-gesperrt", es: "Bloqueado por el caos" },
  skillsSelected: { en: "skills selected", zh: "已选技能", fr: "compétences sélectionnées", de: "Skills ausgewählt", es: "habilidades seleccionadas" },
  startSeason: { en: "Start Season", zh: "开始赛季", fr: "Lancer la saison", de: "Saison starten", es: "Empezar temporada" },
  unavailableTitle: { en: "BUILD PRESET UNAVAILABLE", zh: "预置构建不可用", fr: "PRÉRÉGLAGE INDISPONIBLE", de: "BUILD-VOREINSTELLUNG NICHT VERFÜGBAR", es: "PRECONFIGURACIÓN DE BUILD NO DISPONIBLE" },
  unavailableBody: { en: "This build preset could not be loaded.", zh: "这个构建预置无法加载。", fr: "Ce préréglage de build n'a pas pu être chargé.", de: "Diese Build-Voreinstellung konnte nicht geladen werden.", es: "No se pudo cargar esta preconfiguración de build." },
  startNew: { en: "Start a New Build", zh: "重新开始构建", fr: "Lancer un nouveau build", de: "Neuen Build starten", es: "Empezar un nuevo build" },
  unknownSkill: { en: "Unknown skill", zh: "未知技能", fr: "Compétence inconnue", de: "Unbekannter Skill", es: "Habilidad desconocida" },
  targetLabel: { en: "Target", zh: "目标", fr: "Cible", de: "Ziel", es: "Objetivo" },
};

function t(key: keyof typeof UI, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  return UI[key][lang === "zh-CN" ? "zh" : lang === "fr" ? "fr" : lang === "de" ? "de" : lang === "es" ? "es" : "en"];
}

function attrLabel(attr: Attribute, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  const l = ATTR_LABELS[attr];
  return lang === "zh-CN" ? l.zh : lang === "fr" ? l.fr : lang === "de" ? l.de : lang === "es" ? l.es : l.en;
}

// All draftable skills grouped by attribute, bonus desc, legend name asc.
const SKILLS_BY_ATTR: Record<Attribute, ResolvedSkill[]> = (() => {
  const map = {} as Record<Attribute, ResolvedSkill[]>;
  for (const attr of ATTRIBUTES) map[attr] = [];
  for (const team of HISTORIC_TEAMS) {
    for (const player of team.players) {
      for (const skill of player.skills) {
        map[skill.attribute].push({ ...skill, player, team });
      }
    }
  }
  for (const attr of ATTRIBUTES) {
    map[attr].sort((a, b) => b.bonus - a.bonus || a.player.fullName.localeCompare(b.player.fullName));
  }
  return map;
})();

const RARITY_CLASS: Record<string, string> = {
  legendary: "text-[#F2CA50]",
  epic: "text-purple-400",
  rare: "text-[#A8A8B3]",
};

export function PresetBuilder({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B12]" />}>
      <PresetBuilderInner lang={lang} />
    </Suspense>
  );
}

function PresetBuilderInner({ lang }: { lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const presetSlug = searchParams.get("preset") || "";
  const targetId = searchParams.get("target") || "";
  const mode = searchParams.get("mode") || "classic";
  const isBlind = mode === "blind";

  const preset = useMemo(() => (presetSlug ? getPresetBySlug(presetSlug) : undefined), [presetSlug]);
  const buildGuide = useMemo(() => (preset ? getBuildBySlug(preset.slug) : undefined), [preset]);
  const targetArchetype = useMemo(() => (targetId ? getArchetypeById(targetId) : undefined), [targetId]);

  const [seed] = useState(() => Math.floor(Math.random() * 1000000));
  // Chaos locks 2 random attributes for the whole run.
  const [chaosLocks] = useState<Attribute[]>(() => {
    if (mode !== "chaos") return [];
    const pool = [...ATTRIBUTES];
    const a = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    const b = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    return [a, b];
  });

  const effectiveAttrs = useMemo(
    () => ATTRIBUTES.filter((a) => !chaosLocks.includes(a)),
    [chaosLocks]
  );

  const [slots, setSlots] = useState<Partial<Record<Attribute, string>>>(() => {
    if (!preset) return {};
    const initial: Partial<Record<Attribute, string>> = {};
    for (const id of preset.skillIds) {
      const skill = getSkillById(id);
      if (skill && !chaosLocks.includes(skill.attribute)) {
        initial[skill.attribute] = id;
      }
    }
    return initial;
  });
  const [openAttr, setOpenAttr] = useState<Attribute | null>(null);

  useEffect(() => {
    if (preset) {
      trackEvent("builder_preset_loaded", { build_id: preset.slug, mode, lang });
    } else if (targetArchetype) {
      trackEvent("builder_target_loaded", { archetype_id: targetArchetype.id, mode, lang });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resolvedSlots = useMemo(() => {
    const out: Partial<Record<Attribute, ResolvedSkill>> = {};
    for (const attr of effectiveAttrs) {
      const id = slots[attr];
      if (id) {
        const skill = getSkillById(id);
        if (skill) out[attr] = skill;
      }
    }
    return out;
  }, [slots, effectiveAttrs]);

  const filled = Object.keys(resolvedSlots).length;
  const total = effectiveAttrs.length;
  const allFilled = filled === total;

  const modifiedCount = useMemo(() => {
    if (!preset) return 0;
    let n = 0;
    for (const id of preset.skillIds) {
      const skill = getSkillById(id);
      if (skill && !chaosLocks.includes(skill.attribute) && slots[skill.attribute] !== id) n++;
    }
    return n;
  }, [preset, slots, chaosLocks]);

  const ovr = useMemo(() => {
    const denom = total * 10;
    const sum = Object.values(resolvedSlots).reduce((s, sk) => s + sk.bonus, 0);
    return Math.max(0, Math.min(99, Math.round((sum / denom) * 99)));
  }, [resolvedSlots, total]);

  // --- Invalid preset fallback ---
  if (presetSlug && !preset) {
    return (
      <main className="min-h-screen bg-[#0B0B12] text-white flex flex-col">
        <HeaderBar lang={lang} />
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-md w-full glass-card rounded-2xl p-8 text-center">
            <Dices className="h-10 w-10 text-[#FF5E07] mx-auto mb-4" />
            <h1 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide mb-2">
              {t("unavailableTitle", lang)}
            </h1>
            <p className="text-[#A8A8B3] mb-6">{t("unavailableBody", lang)}</p>
            <Button asChild href={`/${lang}/build/mode`} variant="primary" size="lg" fullWidth>
              <span className="flex items-center justify-center gap-2">
                {t("startNew", lang)} <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const startSeason = () => {
    if (!allFilled) return;
    const history = effectiveAttrs.map((a) => resolvedSlots[a]!.id).join(",");
    const firstSkill = effectiveAttrs.map((a) => resolvedSlots[a]!).find(Boolean);
    const teamId = firstSkill ? firstSkill.team.id : HISTORIC_TEAMS[seed % HISTORIC_TEAMS.length].id;
    const position = preset?.position || "SG";
    const params = new URLSearchParams({
      mode,
      team: teamId,
      position,
      seed: seed.toString(),
      history,
    });
    if (preset) params.set("preset", preset.slug);
    if (targetArchetype) params.set("target", targetArchetype.id);
    trackEvent("start_build", {
      mode,
      lang,
      source: preset ? "build_preset" : "archetype_target",
      build_id: preset?.slug,
      archetype_id: targetArchetype?.id,
    });
    router.push(`/${lang}/build/preview?${params.toString()}`);
  };

  const pickSkill = (attr: Attribute, id: string) => {
    playPick();
    const wasEmpty = !slots[attr];
    setSlots((s) => ({ ...s, [attr]: id }));
    setOpenAttr(null);
    if (wasEmpty && filled + 1 === total) {
      playDraftComplete();
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0B12] text-white font-sans selection:bg-[#F2CA50]/30 flex flex-col">
      <HeaderBar lang={lang} />

      {/* Entry banner */}
      <div className="border-b border-white/8 bg-[#111317]">
        <div className="stadium-glow" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6">
          {preset ? (
            <>
              <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-2">
                {t("presetLoaded", lang)}
              </p>
              <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase tracking-wide mb-2">
                {buildGuide
                  ? lang === "zh-CN"
                    ? buildGuide.titleZh
                    : lang === "fr"
                      ? buildGuide.titleFr
                      : buildGuide.title
                  : preset.slug}
              </h1>
              <p className="text-[#A8A8B3]">
                {preset.skillIds.length} {t("recommendedLoaded", lang)}
                {modifiedCount > 0 && (
                  <span className="ml-2 text-[#F2CA50]">
                    · {t("presetModified", lang)} ({modifiedCount}/{preset.skillIds.length})
                  </span>
                )}
              </p>
            </>
          ) : targetArchetype ? (
            <>
              <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-2">
                {t("targetLoaded", lang)} — {t("targetLabel", lang)}
              </p>
              <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase tracking-wide mb-2">
                {lang === "zh-CN"
                  ? targetArchetype.nameZh
                  : lang === "fr"
                    ? targetArchetype.nameFr
                    : targetArchetype.name}
              </h1>
              <p className="text-[#A8A8B3]">{t("targetHint", lang)}</p>
            </>
          ) : (
            <>
              <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-2">
                BUILD A HOOPER
              </p>
              <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl uppercase tracking-wide">
                {lang === "zh-CN" ? "选择你的 13 项技能" : lang === "fr" ? "Choisissez vos 13 compétences" : lang === "de" ? "Wähle deine 13 Skills" : lang === "es" ? "Elige tus 13 habilidades" : "Pick Your 13 Skills"}
              </h1>
            </>
          )}
          {chaosLocks.length > 0 && (
            <p className="mt-3 text-sm text-[#FF5E07]">
              Chaos: {chaosLocks.map((a) => attrLabel(a, lang)).join(" · ")} {t("chaosLocked", lang)}
            </p>
          )}
        </div>
      </div>

      {/* Slot grid */}
      <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {ATTRIBUTES.map((attr) => {
            if (chaosLocks.includes(attr)) {
              return (
                <div key={attr} className="rounded-xl border border-[#FF5E07]/40 bg-[#FF5E07]/5 p-4 opacity-70">
                  <div className="text-[10px] uppercase tracking-widest text-[#A8A8B3] mb-1">{attrLabel(attr, lang)}</div>
                  <div className="flex items-center gap-2 text-[#FF5E07] text-sm font-bold">
                    <Lock className="h-4 w-4" /> {t("chaosLocked", lang)}
                  </div>
                </div>
              );
            }
            const skill = resolvedSlots[attr];
            const isOpen = openAttr === attr;
            return (
              <div
                key={attr}
                className={`rounded-xl border p-4 transition-colors ${
                  isOpen ? "border-[#F2CA50]/60 bg-[#F2CA50]/5" : "border-white/8 bg-white/[0.03]"
                }`}
              >
                <div className="text-[10px] uppercase tracking-widest text-[#A8A8B3] mb-1">
                  {attrLabel(attr, lang)}
                </div>
                {skill ? (
                  <>
                    <div className="font-bold text-white text-sm leading-tight">
                      {isBlind ? "???" : skill.player.fullName}
                    </div>
                    <div className={`text-xs ${RARITY_CLASS[skill.rarity]} mt-0.5`}>
                      +{skill.bonus} · {skill.rarity}
                    </div>
                    <button
                      onClick={() => setOpenAttr(isOpen ? null : attr)}
                      className="mt-2 text-xs uppercase tracking-wider text-[#F2CA50] hover:underline"
                    >
                      {t("change", lang)}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setOpenAttr(isOpen ? null : attr)}
                    className="w-full text-left text-sm text-[#A8A8B3] hover:text-white border border-dashed border-white/15 rounded-lg px-3 py-2 mt-1"
                  >
                    + {t("chooseSkill", lang)}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Skill picker */}
        {openAttr && !chaosLocks.includes(openAttr) && (
          <div className="mt-4 rounded-xl border border-[#F2CA50]/30 bg-[#111317] p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-[family-name:var(--font-anton)] text-lg uppercase tracking-wide">
                {attrLabel(openAttr, lang)}
              </h2>
              <button onClick={() => setOpenAttr(null)} className="text-xs text-[#A8A8B3] hover:text-white uppercase tracking-wider">
                ✕
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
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
                      <span className="block text-sm font-bold text-white truncate">
                        {isBlind ? "???" : sk.player.fullName}
                      </span>
                      <span className="block text-xs text-[#A8A8B3] truncate">
                        {sk.team.teamShortName} {sk.team.season}
                      </span>
                    </span>
                    <span className={`text-sm font-bold shrink-0 ${RARITY_CLASS[sk.rarity]}`}>+{sk.bonus}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Sticky bottom bar */}
      <div className="sticky bottom-0 border-t border-white/8 bg-[#0B0B12]/95 backdrop-blur px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="text-sm text-[#A8A8B3] text-center sm:text-left">
            <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-white">{filled}</span>
            {" / "}
            {total} {t("skillsSelected", lang)}
            {filled > 0 && (
              <span className="ml-2 text-[#F2CA50] font-bold">OVR ~{ovr}</span>
            )}
          </div>
          <Button
            onClick={startSeason}
            disabled={!allFilled}
            variant="primary"
            size="xl"
            fullWidth
            className="sm:w-auto sm:ml-auto"
          >
            <span className="flex items-center justify-center gap-2">
              {t("startSeason", lang)} <ChevronRight className="h-5 w-5" />
            </span>
          </Button>
        </div>
      </div>
    </main>
  );
}

function HeaderBar({ lang }: { lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <header className="h-14 border-b border-white/8 bg-[#0B0B12] flex items-center justify-between px-4 sm:px-6 lg:px-10 shrink-0">
      <a
        href={`/${lang}`}
        className="font-[family-name:var(--font-anton)] text-lg uppercase tracking-wider text-white"
      >
        HooperVault
      </a>
      <div className="flex items-center gap-3">
        <a
          href={`/${lang}/build/position?mode=classic`}
          className="hidden sm:inline-flex items-center gap-1 text-xs uppercase tracking-wider text-[#A8A8B3] hover:text-white"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {lang === "zh-CN" ? "改为抽选模式" : lang === "fr" ? "Plutôt une draft" : lang === "de" ? "Stattdessen Draft" : lang === "es" ? "Mejor una draft" : "Draft instead"}
        </a>
        <SoundToggle
          onLabel={lang === "zh-CN" ? "开启声音" : lang === "fr" ? "Activer le son" : lang === "de" ? "Sound an" : lang === "es" ? "Activar sonido" : undefined}
          offLabel={lang === "zh-CN" ? "关闭声音" : lang === "fr" ? "Couper le son" : lang === "de" ? "Sound aus" : lang === "es" ? "Silenciar" : undefined}
        />
      </div>
    </header>
  );
}

