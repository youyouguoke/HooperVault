"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Eye, EyeOff, ChevronRight, Info, Zap } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type ModeDef = {
  id: string;
  title: string;
  description: string;
  details: string;
  icon: typeof Eye;
  badge: string;
  difficulty: string;
  href: string;
};

const MODES_EN: ModeDef[] = [
  {
    id: "classic",
    title: "Classic Draft",
    description: "See your choices. Build with strategy.",
    details: "Pick legendary skills with full transparency. Perfect for first-time players and strategic builders.",
    icon: Eye,
    badge: "Recommended",
    difficulty: "Normal",
    href: "/en/build/position?mode=classic",
  },
  {
    id: "blind",
    title: "Blind Draft",
    description: "Choose by ability, not reputation.",
    details: "Legend names are hidden. Focus purely on skill bonuses and surprise synergies.",
    icon: EyeOff,
    badge: "Challenge",
    difficulty: "Hard",
    href: "/en/build/position?mode=blind",
  },
  {
    id: "chaos",
    title: "Chaos Draft",
    description: "Unexpected restrictions. Every draft different.",
    details: "Two attributes get locked for the whole draft, and one random round becomes a blind gamble. Adapt or fail.",
    icon: Zap,
    badge: "Challenge Mode",
    difficulty: "Chaos",
    href: "/en/build/position?mode=chaos",
  },
];

const MODES_ZH: ModeDef[] = [
  {
    id: "classic",
    title: "经典选秀",
    description: "看清选项，策略构建。",
    details: "透明地选择传奇技能。适合新手和喜欢策略规划的玩家。",
    icon: Eye,
    badge: "推荐",
    difficulty: "普通",
    href: "/zh-CN/build/position?mode=classic",
  },
  {
    id: "blind",
    title: "盲选选秀",
    description: "只看能力，不看名气。",
    details: "隐藏传奇姓名，只关注技能加成和惊喜协同。",
    icon: EyeOff,
    badge: "挑战",
    difficulty: "困难",
    href: "/zh-CN/build/position?mode=blind",
  },
  {
    id: "chaos",
    title: "混沌选秀",
    description: "随机限制，每场都不同。",
    details: "随机锁定两个属性贯穿全场，另有一轮盲选博弈。适应规则，或者翻车。",
    icon: Zap,
    badge: "挑战模式",
    difficulty: "混沌",
    href: "/zh-CN/build/position?mode=chaos",
  },
];

const MODES_FR: ModeDef[] = [
  {
    id: "classic",
    title: "Draft classique",
    description: "Voyez vos choix. Construisez avec stratégie.",
    details: "Choisissez des compétences de légende en toute transparence. Parfait pour les nouveaux joueurs et les bâtisseurs stratégiques.",
    icon: Eye,
    badge: "Recommandé",
    difficulty: "Normale",
    href: "/fr/build/position?mode=classic",
  },
  {
    id: "blind",
    title: "Draft aveugle",
    description: "Choisissez selon les capacités, pas la réputation.",
    details: "Les noms des légendes sont masqués. Concentrez-vous sur les bonus de compétences et les synergies surprises.",
    icon: EyeOff,
    badge: "Défi",
    difficulty: "Difficile",
    href: "/fr/build/position?mode=blind",
  },
  {
    id: "chaos",
    title: "Draft du chaos",
    description: "Restrictions inattendues. Chaque draft est différente.",
    details: "Deux attributs sont verrouillés pour toute la draft, et un tour aléatoire devient un pari aveugle. Adaptez-vous ou échouez.",
    icon: Zap,
    badge: "Mode défi",
    difficulty: "Chaos",
    href: "/fr/build/position?mode=chaos",
  },
];

const MODES_DE: ModeDef[] = [
  {
    id: "classic",
    title: "Klassischer Draft",
    description: "Sieh deine Optionen. Bau mit Strategie.",
    details: "Wähle legendäre Skills mit voller Transparenz. Perfekt für Neulinge und strategische Builder.",
    icon: Eye,
    badge: "Empfohlen",
    difficulty: "Normal",
    href: "/de/build/position?mode=classic",
  },
  {
    id: "blind",
    title: "Blind-Draft",
    description: "Wähle nach Fähigkeit, nicht nach Ruf.",
    details: "Legendennamen sind versteckt. Konzentriere dich rein auf Skill-Boni und überraschende Synergien.",
    icon: EyeOff,
    badge: "Herausforderung",
    difficulty: "Schwer",
    href: "/de/build/position?mode=blind",
  },
  {
    id: "chaos",
    title: "Chaos-Draft",
    description: "Unerwartete Einschränkungen. Jeder Draft anders.",
    details: "Zwei Attribute werden für den gesamten Draft gesperrt, und eine zufällige Runde wird zum blinden Glücksspiel. Passe dich an oder scheitere.",
    icon: Zap,
    badge: "Challenge-Modus",
    difficulty: "Chaos",
    href: "/de/build/position?mode=chaos",
  },
];

const MODES_ES: ModeDef[] = [
  {
    id: "classic",
    title: "Draft clásico",
    description: "Ve tus opciones. Construye con estrategia.",
    details: "Elige habilidades de leyenda con total transparencia. Perfecto para nuevos jugadores y constructores estratégicos.",
    icon: Eye,
    badge: "Recomendado",
    difficulty: "Normal",
    href: "/es/build/position?mode=classic",
  },
  {
    id: "blind",
    title: "Draft a ciegas",
    description: "Elige por habilidad, no por reputación.",
    details: "Los nombres de las leyendas están ocultos. Concéntrate en los bonus de habilidades y en sinergias sorpresa.",
    icon: EyeOff,
    badge: "Desafío",
    difficulty: "Difícil",
    href: "/es/build/position?mode=blind",
  },
  {
    id: "chaos",
    title: "Draft caótico",
    description: "Restricciones inesperadas. Cada draft es diferente.",
    details: "Dos atributos quedan bloqueados durante todo el draft y una ronda aleatoria se convierte en una apuesta a ciegas. Adáptate o fracasa.",
    icon: Zap,
    badge: "Modo desafío",
    difficulty: "Caos",
    href: "/es/build/position?mode=chaos",
  },
];

const LABELS = {
  startPrefix: { en: "Start", zhCN: "开始", fr: "Commencer", de: "Start", es: "Empezar" },
  difficulty: { en: "Difficulty", zhCN: "难度", fr: "Difficulté", de: "Schwierigkeit", es: "Dificultad" },
};

function pickLabel(dict: { en: string; zhCN: string; fr: string; de: string; es: string }, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  return lang === "zh-CN" ? dict.zhCN : lang === "fr" ? dict.fr : lang === "de" ? dict.de : lang === "es" ? dict.es : dict.en;
}

export function ModeCards({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <Suspense fallback={<div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto min-h-[420px]" />}>
      <ModeCardsInner lang={lang} />
    </Suspense>
  );
}

function ModeCardsInner({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const searchParams = useSearchParams();
  // Builder Entry Context (V2.3): a Build Guide preset or Archetype target rides along
  // through mode selection into /build/preset.
  const preset = searchParams.get("preset") || "";
  const target = searchParams.get("target") || "";
  const modes = (lang === "zh-CN" ? MODES_ZH : lang === "fr" ? MODES_FR : lang === "de" ? MODES_DE : lang === "es" ? MODES_ES : MODES_EN).map((m) => {
    if (!preset && !target) return m;
    const params = new URLSearchParams({ mode: m.id });
    if (preset) params.set("preset", preset);
    if (target) params.set("target", target);
    return { ...m, href: `/${lang}/build/preset?${params.toString()}` };
  });
  const diffLabel = pickLabel(LABELS.difficulty, lang);
  const startLabel = pickLabel(LABELS.startPrefix, lang);

  return (
    <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
      {modes.map((mode) => (
        <div
          key={mode.id}
          className={`glass-card rounded-2xl p-8 flex flex-col hover:bg-white/5 transition-all duration-300 ${
            mode.id === "classic"
              ? "border-[#F2CA50]/30 shadow-[0_0_30px_rgba(242,202,80,0.08)]"
              : ""
          }`}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="h-14 w-14 rounded-xl bg-[#F2CA50]/10 border border-[#F2CA50]/20 flex items-center justify-center">
              <mode.icon className="h-7 w-7 text-[#F2CA50]" />
            </div>
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-wider px-2 py-1 rounded bg-[#1a1c20] text-[#A8A8B3]">
              {mode.badge}
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-2">
            {mode.title}
          </h2>
          <p className="text-[#A8A8B3] mb-4">{mode.description}</p>
          <div className="flex items-center gap-2 text-sm text-[#F2CA50] mb-6">
            <Info className="h-4 w-4" />
            <span>{mode.details}</span>
          </div>
          <div className="mt-auto space-y-4">
            <div className="flex items-center justify-between text-sm border-t border-white/8 pt-4">
              <span className="text-[#A8A8B3]">{diffLabel}</span>
              <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-white">{mode.difficulty}</span>
            </div>
            <Button
              asChild
              href={mode.href}
              variant={mode.id === "classic" ? "primary" : "outline"}
              fullWidth
              size="lg"
            >
              <span
                className="flex items-center justify-center gap-2"
                onClick={() => {
                  trackEvent("start_build", { mode: mode.id, lang });
                }}
              >
                {startLabel} {mode.title} <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
