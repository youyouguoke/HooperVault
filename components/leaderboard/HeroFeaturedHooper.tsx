"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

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

const POSITIONS: Record<string, { en: string; zh: string }> = {
  pg: { en: "Point Guard", zh: "控球后卫" },
  sg: { en: "Shooting Guard", zh: "得分后卫" },
  sf: { en: "Small Forward", zh: "小前锋" },
  pf: { en: "Power Forward", zh: "大前锋" },
  c: { en: "Center", zh: "中锋" },
};

function getTier(overall: number, isZh: boolean): { label: string; color: string } {
  if (overall >= 95) return { label: isZh ? "传奇级别" : "Legendary Tier", color: "#F2CA50" };
  if (overall >= 90) return { label: isZh ? "精英级别" : "Elite Tier", color: "#6CB9FF" };
  if (overall >= 80) return { label: isZh ? "球星级别" : "Star Tier", color: "#FF5E07" };
  return { label: isZh ? "潜力新星" : "Rising", color: "#A8A8B3" };
}

export function HeroFeaturedHooper({ lang = "en" }: { lang?: "en" | "zh-CN" }) {
  const isZh = lang === "zh-CN";
  const [hooper, setHooper] = useState<HeroHooper | null>(null);

  useEffect(() => {
    fetch("/api/hoopers?limit=1")
      .then((res) => res.json())
      .then((data) => {
        const first = data?.hoopers?.[0];
        if (first) setHooper(first);
      })
      .catch(() => {});
  }, []);

  const wrapperClasses =
    "legendary-card rounded-xl p-4 w-full max-w-md transform rotate-y-[-10deg] hover:rotate-y-0 transition-transform duration-500 hover:scale-105 perspective-1000 mx-auto";

  // Fallback: static showcase card (server-rendered, swapped for a real
  // community build once the leaderboard API responds).
  if (!hooper) {
    return (
      <div className={`${wrapperClasses} cursor-pointer`}>
        <div className="relative h-80 rounded-lg overflow-hidden mb-4 border border-white/10 bg-gradient-to-br from-[#333539] to-[#1a1c20]">
          <picture>
            <source srcSet="/images/hero-card.webp" type="image/webp" />
            <img
              src="/images/hero-card.jpg"
              alt={isZh ? "篮球运动员扣篮插画" : "Basketball player mid-dunk with dramatic stadium lighting"}
              className="w-full h-full object-cover opacity-90 mix-blend-luminosity"
              fetchPriority="high"
              width={512}
              height={640}
            />
          </picture>
          <div className="absolute top-4 right-4 bg-[#333539]/90 backdrop-blur border border-[#F2CA50]/50 text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-2xl font-bold px-3 py-1 rounded">
            98
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">Orion Steele</h3>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="bg-[#333539] text-[#D0C5AF] font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded">
                {isZh ? "组织者" : "Playmaker"}
              </span>
              <span className="bg-[#F2CA50]/20 text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded border border-[#F2CA50]/30">
                {isZh ? "传奇级别" : "Legendary Tier"}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
            {(isZh
              ? [
                  { label: "得分", value: 95 },
                  { label: "防守", value: 88 },
                  { label: "速度", value: 92 },
                ]
              : [
                  { label: "Scoring", value: 95 },
                  { label: "Defense", value: 88 },
                  { label: "Speed", value: 92 },
                ]
            ).map((stat) => (
              <div key={stat.label} className="bg-[#1a1c20] p-2 rounded flex flex-col items-center">
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{stat.label}</span>
                <span className={`font-[family-name:var(--font-space-grotesk)] text-2xl font-bold ${stat.label === "Defense" || stat.label === "防守" ? "text-[#6CB9FF]" : "text-[#F2CA50]"}`}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const tier = getTier(hooper.overall, isZh);
  const pos = POSITIONS[hooper.position?.toLowerCase()] || { en: hooper.position, zh: hooper.position };
  const record =
    hooper.season_wins != null && hooper.season_losses != null
      ? `${hooper.season_wins}-${hooper.season_losses}`
      : "—";

  return (
    <Link
      href={`/${lang}/hooper?slug=${hooper.slug}`}
      className={`${wrapperClasses} block group`}
      aria-label={isZh ? `查看 ${displayName(hooper)} 的传奇生涯` : `View ${displayName(hooper)}'s legacy`}
      onClick={() => trackEvent("featured_hooper_click", { slug: hooper.slug, overall: hooper.overall, lang })}
    >
      <div className="relative h-80 rounded-lg overflow-hidden mb-4 border border-white/10 bg-gradient-to-br from-[#333539] to-[#1a1c20]">
        <img
          src={getAvatar(hooper)}
          alt={displayName(hooper)}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute top-4 right-4 bg-[#333539]/90 backdrop-blur border border-[#F2CA50]/50 text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-2xl font-bold px-3 py-1 rounded">
          {hooper.overall}
        </div>
        {hooper.championship ? (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#F2CA50]/90 text-[#0B0B12] font-[family-name:var(--font-space-grotesk)] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            <Trophy className="h-3.5 w-3.5" />
            {isZh ? "总冠军" : "Champion"}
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
              {isZh ? pos.zh : pos.en}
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
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{isZh ? "战绩" : "Record"}</span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#6CB9FF]">{record}</span>
          </div>
          <div className="bg-[#1a1c20] p-2 rounded flex flex-col items-center">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{isZh ? "场均得分" : "PPG"}</span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F2CA50]">{hooper.ppg ?? "—"}</span>
          </div>
          <div className="bg-[#1a1c20] p-2 rounded flex flex-col items-center">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider text-[#A8A8B3]">{isZh ? "冠军" : "Title"}</span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F2CA50]">
              {hooper.championship ? (isZh ? "是" : "Yes") : "—"}
            </span>
          </div>
        </div>
        <div className="pt-1 text-center">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F2CA50] uppercase tracking-wider">
            {isZh ? "查看传奇生涯" : "View Legacy"}
            <Trophy className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
