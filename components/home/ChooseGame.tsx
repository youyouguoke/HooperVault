"use client";

import Link from "next/link";
import { ChevronRight, Hammer, Target } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type Step = { label: string };

type GameDef = {
  id: string;
  icon: typeof Hammer;
  title: string;
  tagline: string;
  steps: Step[];
  description: string;
  cta: string;
  href: string;
  accent: string;
};

export function ChooseGame({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const isZh = lang === "zh-CN";

  const games: GameDef[] =
    lang === "zh-CN"
    ? [
        {
          id: "builder",
          icon: Hammer,
          title: "球员构建器",
          tagline: "自由创建",
          steps: [{ label: "创建" }, { label: "打造 Hooper" }, { label: "模拟赛季" }],
          description: "挑选传奇、偷取技能、打满 82 场完整赛季，打造属于你的球员传奇生涯。",
          cta: "开始构建",
          href: "/zh-CN/build/mode",
          accent: "#F2CA50",
        },
        {
          id: "bucket",
          icon: Target,
          title: "Build a Bucket",
          tagline: "每日挑战",
          steps: [{ label: "挑战" }, { label: "解得分难题" }, { label: "上榜对比" }],
          description: "每天一道固定种子的选秀题目，所有人解同一道题——提交你的答案，上排行榜对比。",
          cta: "玩今日挑战",
          href: "/zh-CN/challenge",
          accent: "#FF5E07",
        },
      ]
    : lang === "fr"
    ? [
        {
          id: "builder",
          icon: Hammer,
          title: "Créateur de Joueur",
          tagline: "Créer",
          steps: [{ label: "Créer" }, { label: "Build votre Hooper" }, { label: "Simuler" }],
          description: "Draftez des légendes, volez leurs skills et disputez une saison complète de 82 matchs. Votre build, votre héritage.",
          cta: "Commencer à build",
          href: "/fr/build/mode",
          accent: "#F2CA50",
        },
        {
          id: "bucket",
          icon: Target,
          title: "Build a Bucket",
          tagline: "Défi",
          steps: [{ label: "Défi" }, { label: "Résolvez un problème de scoring" }, { label: "Comparez" }],
          description: "Un prompt de draft quotidien avec une seed fixe. Tout le monde résout le même puzzle — soumettez votre réponse et comparez sur le classement.",
          cta: "Jouer au défi du jour",
          href: "/fr/challenge",
          accent: "#FF5E07",
        },
      ]
    : lang === "de"
    ? [
        {
          id: "builder",
          icon: Hammer,
          title: "Spieler-Builder",
          tagline: "Erstellen",
          steps: [{ label: "Erstellen" }, { label: "Baue deinen Hooper" }, { label: "Simulieren" }],
          description: "Drafte Legenden, klau ihre Skills und spiele eine komplette Saison mit 82 Spielen. Dein Build, dein Vermächtnis.",
          cta: "Jetzt bauen",
          href: "/de/build/mode",
          accent: "#F2CA50",
        },
        {
          id: "bucket",
          icon: Target,
          title: "Build a Bucket",
          tagline: "Challenge",
          steps: [{ label: "Challenge" }, { label: "Löse ein Scoring-Problem" }, { label: "Vergleiche" }],
          description: "Ein täglicher Draft-Prompt mit festem Seed. Alle lösen dasselbe Rätsel — reiche deine Antwort ein und vergleiche dich im Leaderboard.",
          cta: "Spiele die Challenge des Tages",
          href: "/de/challenge",
          accent: "#FF5E07",
        },
      ]
    : lang === "es"
    ? [
        {
          id: "builder",
          icon: Hammer,
          title: "Creador de Jugadores",
          tagline: "Crear",
          steps: [{ label: "Crear" }, { label: "Buildea tu Hooper" }, { label: "Simula" }],
          description: "Draftea leyendas, roba sus Skills y juega una temporada completa de 82 partidos. Tu Build, tu legado.",
          cta: "Empieza a buildear",
          href: "/es/build/mode",
          accent: "#F2CA50",
        },
        {
          id: "bucket",
          icon: Target,
          title: "Build a Bucket",
          tagline: "Challenge",
          steps: [{ label: "Challenge" }, { label: "Resuelve un problema de anotación" }, { label: "Compara" }],
          description: "Un prompt de draft diario con Seed fija. Todos resuelven el mismo puzzle: envía tu respuesta y compara en la clasificación.",
          cta: "Juega el Challenge de hoy",
          href: "/es/challenge",
          accent: "#FF5E07",
        },
      ]
    : [
        {
          id: "builder",
          icon: Hammer,
          title: "Player Builder",
          tagline: "Create",
          steps: [{ label: "Create" }, { label: "Build your Hooper" }, { label: "Simulate" }],
          description: "Draft legends, steal their skills, and run a full 82-game season. Your build, your legacy.",
          cta: "Start Building",
          href: "/en/build/mode",
          accent: "#F2CA50",
        },
        {
          id: "bucket",
          icon: Target,
          title: "Build a Bucket",
          tagline: "Challenge",
          steps: [{ label: "Challenge" }, { label: "Solve a scoring problem" }, { label: "Compare" }],
          description: "One daily draft prompt with a fixed seed. Everyone solves the same puzzle — submit your answer and compare on the leaderboard.",
          cta: "Play Today's Challenge",
          href: "/en/challenge",
          accent: "#FF5E07",
        },
      ];

  return (
    <section className="border-y border-white/8 bg-[#111317]/50 py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] mb-2">
            {isZh ? "选择玩法" : lang === "fr" ? "Choisissez votre jeu" : lang === "de" ? "Wähle dein Spiel" : lang === "es" ? "Elige tu juego" : "Choose Your Game"}
          </div>
          <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
            {isZh ? "两种玩法" : lang === "fr" ? "Deux façons de jouer" : lang === "de" ? "Zwei Spielmodi" : lang === "es" ? "Dos formas de jugar" : "Two Ways to Play"}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {games.map((game) => (
            <div
              key={game.id}
              className="glass-card rounded-2xl p-7 flex flex-col hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center border"
                  style={{ backgroundColor: `${game.accent}15`, borderColor: `${game.accent}30` }}
                >
                  <game.icon className="h-6 w-6" style={{ color: game.accent }} />
                </div>
                <span
                  className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider px-2 py-1 rounded"
                  style={{ color: game.accent, backgroundColor: `${game.accent}15` }}
                >
                  {game.tagline}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">
                {game.title}
              </h3>
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 mb-3">
                {game.steps.map((step, i) => (
                  <span key={step.label} className="flex items-center gap-1.5">
                    <span className="text-xs text-[#A8A8B3]">{step.label}</span>
                    {i < game.steps.length - 1 && <ChevronRight className="h-3 w-3 text-white/30" />}
                  </span>
                ))}
              </div>
              <p className="text-sm text-[#A8A8B3] leading-relaxed mb-6">{game.description}</p>
              <div className="mt-auto">
                <Link
                  href={game.href}
                  onClick={() => trackEvent("game_choice_click", { game: game.id, lang })}
                  className="inline-flex items-center justify-center gap-2 w-full rounded-xl border px-6 py-3 text-sm font-bold uppercase tracking-wider transition-colors"
                  style={{ borderColor: `${game.accent}40`, color: game.accent, backgroundColor: `${game.accent}08` }}
                >
                  {game.cta}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
