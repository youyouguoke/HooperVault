"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { getTopHoopers } from "@/lib/leaderboard-client";

type HeroHooper = {
  slug: string;
  position: string;
  overall: number;
  archetype: string;
  first_name: string | null;
  last_name: string | null;
  season_wins: number | null;
  season_losses: number | null;
  ppg: number | null;
  championship: number | null;
  custom_image: string | null;
};

const CARTOON_AVATARS = [
  "/images/cartoon-avatars/avatar-01.jpg",
  "/images/cartoon-avatars/avatar-02.jpg",
  "/images/cartoon-avatars/avatar-03.jpg",
  "/images/cartoon-avatars/avatar-04.jpg",
  "/images/cartoon-avatars/avatar-05.jpg",
  "/images/cartoon-avatars/avatar-06.jpg",
  "/images/cartoon-avatars/avatar-07.jpg",
  "/images/cartoon-avatars/avatar-08.jpg",
  "/images/cartoon-avatars/avatar-09.jpg",
  "/images/cartoon-avatars/avatar-10.jpg",
];

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash + slug.charCodeAt(i)) & 0xffffffff;
  }
  hash ^= hash >>> 16;
  hash = (hash * 0x85ebca6b) & 0xffffffff;
  hash ^= hash >>> 13;
  hash = (hash * 0xc2b2ae35) & 0xffffffff;
  hash ^= hash >>> 16;
  return Math.abs(hash);
}

function getAvatar(h: HeroHooper): string {
  return h.custom_image || CARTOON_AVATARS[hashSlug(h.slug) % CARTOON_AVATARS.length];
}

function displayName(h: HeroHooper): string {
  if (h.first_name && h.last_name) return `${h.first_name} ${h.last_name}`;
  if (h.first_name) return h.first_name;
  if (h.last_name) return h.last_name;
  return h.slug.split("-")[0].toUpperCase() + " Builder";
}

const POSITIONS: Record<string, { en: string; zh: string; fr: string; de: string; es: string }> = {
  pg: { en: "Point Guard", zh: "控球后卫", fr: "Meneur", de: "Point Guard", es: "Base" },
  sg: { en: "Shooting Guard", zh: "得分后卫", fr: "Arrière", de: "Shooting Guard", es: "Escolta" },
  sf: { en: "Small Forward", zh: "小前锋", fr: "Ailier", de: "Small Forward", es: "Alero" },
  pf: { en: "Power Forward", zh: "大前锋", fr: "Ailier fort", de: "Power Forward", es: "Ala-Pívot" },
  c: { en: "Center", zh: "中锋", fr: "Pivot", de: "Center", es: "Pívot" },
};

function pickLang(lang: "en" | "zh-CN" | "fr" | "de" | "es"): "en" | "zh" | "fr" | "de" | "es" {
  return lang === "zh-CN" ? "zh" : lang;
}

function getTier(overall: number, lang: "en" | "zh-CN" | "fr" | "de" | "es"): { label: string; color: string } {
  const L = pickLang(lang);
  if (overall >= 95) return { label: { zh: "传奇级别", fr: "Palier Légendaire", en: "Legendary Tier", de: "Legendäres Level", es: "Nivel Legendario" }[L], color: "#F2CA50" };
  if (overall >= 90) return { label: { zh: "精英级别", fr: "Palier Élite", en: "Elite Tier", de: "Elite-Level", es: "Nivel Élite" }[L], color: "#6CB9FF" };
  if (overall >= 80) return { label: { zh: "球星级别", fr: "Palier Star", en: "Star Tier", de: "Star-Level", es: "Nivel Star" }[L], color: "#FF5E07" };
  return { label: { zh: "潜力新星", fr: "En ascension", en: "Rising", de: "Auf dem Vormarsch", es: "En ascenso" }[L], color: "#A8A8B3" };
}

export function HeroFeaturedHooper({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const L = pickLang(lang);
  const [hooper, setHooper] = useState<HeroHooper | null>(null);

  useEffect(() => {
    let alive = true;
    getTopHoopers<HeroHooper>(1)
      .then((list) => {
        if (alive && list[0]) setHooper(list[0]);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const wrapperClasses =
    "legendary-card rounded-xl p-4 w-full max-w-md transform rotate-y-[-10deg] hover:rotate-y-0 transition-transform duration-500 hover:scale-105 perspective-1000 mx-auto";

  // Loading state: same card skeleton, no legacy image. The real top-1
  // card swaps in as soon as the leaderboard API responds.
  if (!hooper) {
    return (
      <div className={`${wrapperClasses} cursor-pointer`} aria-hidden>
        <div className="relative h-80 rounded-lg overflow-hidden mb-4 border border-white/10 bg-gradient-to-br from-[#333539] to-[#1a1c20] animate-pulse">
          <div className="absolute top-4 right-4 h-9 w-14 rounded bg-white/5" />
        </div>
        <div className="space-y-4 animate-pulse">
          <div className="h-7 w-2/3 rounded bg-white/5" />
          <div className="flex gap-2">
            <div className="h-6 w-20 rounded bg-white/5" />
            <div className="h-6 w-24 rounded bg-white/5" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
            <div className="h-16 rounded bg-white/5" />
            <div className="h-16 rounded bg-white/5" />
            <div className="h-16 rounded bg-white/5" />
          </div>
        </div>
      </div>
    );
  }

  const tier = getTier(hooper.overall, lang);
  const pos = POSITIONS[hooper.position?.toLowerCase()] || { en: hooper.position, zh: hooper.position, fr: hooper.position, de: hooper.position, es: hooper.position };
  const record =
    hooper.season_wins != null && hooper.season_losses != null
      ? `${hooper.season_wins}-${hooper.season_losses}`
      : "—";

  return (
    <Link
      href={`/${lang}/hooper?slug=${hooper.slug}`}
      prefetch={false}
      className={`${wrapperClasses} block group`}
      aria-label={
        L === "zh"
          ? `查看 ${displayName(hooper)} 的传奇生涯`
          : L === "fr"
            ? `Voir l'héritage de ${displayName(hooper)}`
            : L === "es"
              ? `Ver el legado de ${displayName(hooper)}`
              : `View ${displayName(hooper)}'s legacy`
      }
      onClick={() => trackEvent("featured_hooper_click", { slug: hooper.slug, overall: hooper.overall, lang })}
    >
      <div className="relative h-80 rounded-lg overflow-hidden mb-4 border border-white/10 bg-gradient-to-br from-[#333539] to-[#1a1c20]">
        <img
          src={getAvatar(hooper)}
          alt={displayName(hooper)}
          className="w-full h-full object-cover object-top"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute top-4 right-4 bg-[#333539]/90 backdrop-blur border border-[#F2CA50]/50 text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-2xl font-bold px-3 py-1 rounded">
          {hooper.overall}
        </div>
        {hooper.championship ? (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#F2CA50]/90 text-[#0B0B12] font-[family-name:var(--font-space-grotesk)] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            <Trophy className="h-3.5 w-3.5" />
            {L === "zh" ? "总冠军" : L === "fr" ? "Champion" : L === "es" ? "Campeón" : "Champion"}
          </div>
        ) : null}
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
            {displayName(hooper)}
          </h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="bg-[#333539] text-[#D0C5AF] font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded">
              {L === "zh" ? pos.zh : L === "fr" ? pos.fr : L === "es" ? pos.es : pos.en}
            </span>
            <span className="bg-[#333539] text-[#D0C5AF] font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded">
              {hooper.archetype}
            </span>
            <span
              className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded border"
              style={{ color: tier.color, backgroundColor: `${tier.color}20`, borderColor: `${tier.color}30` }}
            >
              {tier.label}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
          <div className="bg-[#1a1c20] p-2 rounded flex flex-col items-center">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{L === "zh" ? "战绩" : L === "fr" ? "Bilan" : L === "es" ? "Récord" : "Record"}</span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#6CB9FF]">{record}</span>
          </div>
          <div className="bg-[#1a1c20] p-2 rounded flex flex-col items-center">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{L === "zh" ? "场均得分" : L === "fr" ? "PTS/M" : L === "es" ? "PPP" : "PPG"}</span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F2CA50]">{hooper.ppg ?? "—"}</span>
          </div>
          <div className="bg-[#1a1c20] p-2 rounded flex flex-col items-center">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{L === "zh" ? "冠军" : L === "fr" ? "Titre" : L === "es" ? "Título" : "Title"}</span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F2CA50]">
              {hooper.championship ? (L === "zh" ? "是" : L === "fr" ? "Oui" : L === "es" ? "Sí" : "Yes") : "—"}
            </span>
          </div>
        </div>
        <div className="pt-1 text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F2CA50] uppercase tracking-wider">
            {L === "zh" ? "查看传奇生涯" : L === "fr" ? "Voir l'héritage" : L === "es" ? "Ver el legado" : "View Legacy"}
            <Trophy className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
