"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { POSITION_MODIFIERS } from "@/data/legends";
import { ATTRIBUTE_LABELS_ZH, type AttributeKey } from "@/lib/build-analysis";

const POSITIONS = ["PG", "SG", "SF", "PF", "C"] as const;

const COPY = {
  en: {
    back: "Back to Modes",
    eyebrow: "Step 2 of 2",
    title: "Pick Your Position",
    subtitle:
      "Your position shapes your Hooper's identity: attribute bonuses apply to the final build and influence generated names.",
    note: "Bonuses are added after all 13 skills are stolen.",
    start: "Start Draft",
    names: {
      PG: "Point Guard",
      SG: "Shooting Guard",
      SF: "Small Forward",
      PF: "Power Forward",
      C: "Center",
    },
    blurbs: {
      PG: "Floor general. Elite passing and handles.",
      SG: "Perimeter scorer. Shooting and speed.",
      SF: "Two-way wing. Finishing and defense.",
      PF: "Interior force. Rebounding and strength.",
      C: "Rim anchor. Blocks and pure power.",
    },
  },
  "zh-CN": {
    back: "返回模式选择",
    eyebrow: "第 2 步 / 共 2 步",
    title: "选择你的位置",
    subtitle:
      "位置决定你的 Hooper 身份：属性加成在 13 项技能偷师完成后结算，并影响生成名。",
    note: "加成在所有技能偷师完成后统一结算。",
    start: "开始选秀",
    names: {
      PG: "控球后卫",
      SG: "得分后卫",
      SF: "小前锋",
      PF: "大前锋",
      C: "中锋",
    },
    blurbs: {
      PG: "场上指挥官。顶级传球与运球。",
      SG: "外线得分手。投射与速度。",
      SF: "攻防一体侧翼。终结与防守。",
      PF: "内线悍将。篮板与力量。",
      C: "禁区支柱。盖帽与纯力量。",
    },
  },
  fr: {
    back: "Retour aux modes",
    eyebrow: "Étape 2 sur 2",
    title: "Choisissez votre position",
    subtitle:
      "Votre position définit l'identité de votre Hooper : les bonus d'attributs s'appliquent au build final et influencent les noms générés.",
    note: "Les bonus sont ajoutés après le vol des 13 compétences.",
    start: "Lancer la draft",
    names: {
      PG: "Meneur",
      SG: "Arrière",
      SF: "Ailier",
      PF: "Ailier fort",
      C: "Pivot",
    },
    blurbs: {
      PG: "Meneur de jeu. Passes et dribble d'élite.",
      SG: "Scoreur extérieur. Tir et vitesse.",
      SF: "Ailier complet. Finition et défense.",
      PF: "Force intérieure. Rebonds et puissance.",
      C: "Pivot de la raquette. Contres et puissance brute.",
    },
  },
  de: {
    back: "Zurück zu den Modi",
    eyebrow: "Schritt 2 von 2",
    title: "Wähle deine Position",
    subtitle:
      "Deine Position prägt die Identität deines Hoopers: Attribut-Boni werden auf den finalen Build angewendet und beeinflussen die generierten Namen.",
    note: "Boni werden nach dem Stehlen aller 13 Skills hinzugefügt.",
    start: "Draft starten",
    names: {
      PG: "Point Guard",
      SG: "Shooting Guard",
      SF: "Small Forward",
      PF: "Power Forward",
      C: "Center",
    },
    blurbs: {
      PG: "Floor General. Elite-Passing und Handles.",
      SG: "Perimeter-Scorer. Wurf und Tempo.",
      SF: "Zwei-Wege-Flügel. Finishing und Verteidigung.",
      PF: "Kraft in der Zone. Rebounds und Stärke.",
      C: "Rim-Protector. Blocks und reine Kraft.",
    },
  },
  es: {
    back: "Volver a los modos",
    eyebrow: "Paso 2 de 2",
    title: "Elige tu posición",
    subtitle:
      "Tu posición define la identidad de tu Hooper: los bonus de atributos se aplican al build final e influyen en los nombres generados.",
    note: "Los bonus se añaden después de robar las 13 habilidades.",
    start: "Empezar draft",
    names: {
      PG: "Base",
      SG: "Escolta",
      SF: "Alero",
      PF: "Ala-Pívot",
      C: "Pívot",
    },
    blurbs: {
      PG: "Director de juego. Pases y bote de élite.",
      SG: "Anotador perimetral. Tiro y velocidad.",
      SF: "Ala de dos bandas. Finalización y defensa.",
      PF: "Fuerza interior. Rebotes y potencia.",
      C: "Ancla del aro. Tapones y pura potencia.",
    },
  },
} as const;

type Lang = "en" | "zh-CN" | "fr" | "de" | "es";

function bonusLine(position: string, lang: Lang): string {
  const mods = POSITION_MODIFIERS[position] || {};
  const sign = lang === "zh-CN" ? "加成" : lang === "de" ? "Bonus" : "bonus";
  const parts = Object.entries(mods).map(([attr, v]) => {
    const label =
      lang === "zh-CN"
        ? ATTRIBUTE_LABELS_ZH[attr as AttributeKey]
        : attr.replace(/_/g, " ");
    return `+${v} ${label}`;
  });
  return `${parts.join(" · ")} ${sign}`;
}

function PositionPickerInner({ lang }: { lang: Lang }) {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "classic";
  const t = COPY[lang];

  return (
    <main className="min-h-screen bg-[#0B0B12] text-white font-sans selection:bg-[#F2CA50]/30 flex flex-col">
      <header className="h-14 border-b border-white/8 bg-[#0B0B12] flex items-center justify-between px-6 lg:px-10 shrink-0">
        <div className="font-[family-name:var(--font-anton)] text-lg uppercase tracking-wider text-white">
          HooperVault
        </div>
        <Button asChild href={`/${lang}/build/mode`} variant="ghost" size="sm">
          <span className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> {t.back}
          </span>
        </Button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        <div className="text-center mb-8 max-w-2xl">
          <div className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-2">
            {t.eyebrow}
          </div>
          <h1 className="font-[family-name:var(--font-anton)] text-4xl lg:text-6xl uppercase tracking-wide mb-3">
            {t.title}
          </h1>
          <p className="text-[#A8A8B3] text-sm lg:text-base">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 lg:gap-4 w-full max-w-5xl">
          {POSITIONS.map((pos) => (
            <Button
              key={pos}
              asChild
              href={`/${lang}/build/team?mode=${mode}&position=${pos}`}
              variant="outline"
              fullWidth
              size="lg"
              className="h-auto"
            >
              <span
                className="flex flex-col items-center gap-2 py-5"
                onClick={() =>
                  trackEvent("position_select", { position: pos, mode, lang })
                }
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F2CA50]">
                  {pos}
                </span>
                <span className="text-white font-bold text-sm">{t.names[pos]}</span>
                <span className="text-[#A8A8B3] text-[11px] leading-snug text-center px-2">
                  {t.blurbs[pos]}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#F2CA50]/70 text-center px-1">
                  {bonusLine(pos, lang)}
                </span>
                <span className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-white mt-1">
                  {t.start} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </Button>
          ))}
        </div>

        <p className="text-[#A8A8B3]/70 text-xs mt-6">{t.note}</p>
      </div>
    </main>
  );
}

export function PositionPicker({ lang = "en" }: { lang?: Lang }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B12]" />}>
      <PositionPickerInner lang={lang} />
    </Suspense>
  );
}
