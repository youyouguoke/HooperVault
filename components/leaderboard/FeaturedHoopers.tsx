"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getTopHoopers } from "@/lib/leaderboard-client";

type Hooper = {
  slug: string;
  overall: number;
  archetype: string;
  first_name: string | null;
  last_name: string | null;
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

/** Same walk-forward dedupe as the leaderboard page: rows on screen should
 * not repeat a cartoon avatar; custom uploads pass through untouched. */
function getDistinctAvatars(hoopers: Hooper[]): string[] {
  const taken = new Set<string>();
  return hoopers.map((h) => {
    if (h.custom_image) return h.custom_image;
    let idx = hashSlug(h.slug) % CARTOON_AVATARS.length;
    let tries = 0;
    while (taken.has(CARTOON_AVATARS[idx]) && tries < CARTOON_AVATARS.length) {
      idx = (idx + 1) % CARTOON_AVATARS.length;
      tries++;
    }
    taken.add(CARTOON_AVATARS[idx]);
    return CARTOON_AVATARS[idx];
  });
}

function getDisplayName(h: Hooper): string {
  if (h.first_name && h.last_name) return `${h.first_name} ${h.last_name}`;
  if (h.first_name) return h.first_name;
  if (h.last_name) return h.last_name;
  return h.slug.split("-")[0].toUpperCase() + " Builder";
}

function getTier(overall: number, lang: "en" | "zh-CN" | "fr" | "de" | "es"): { label: string; color: string } {
  if (overall >= 95) return { label: lang === "zh-CN" ? "传奇" : lang === "fr" ? "Légendaire" : lang === "de" ? "Legendär" : lang === "es" ? "Legendario" : "Legendary", color: "#F2CA50" };
  if (overall >= 90) return { label: lang === "zh-CN" ? "精英" : lang === "fr" ? "Élite" : lang === "de" ? "Elite" : lang === "es" ? "Élite" : "Elite", color: "#6CB9FF" };
  if (overall >= 80) return { label: lang === "zh-CN" ? "球星" : lang === "fr" ? "Star" : lang === "de" ? "Star" : "Star", color: "#FF5E07" };
  return { label: lang === "zh-CN" ? "潜力新星" : lang === "fr" ? "En ascension" : lang === "de" ? "Aufsteigend" : lang === "es" ? "En ascenso" : "Rising", color: "#A8A8B3" };
}

const UI = {
  viewLeaderboard: { en: "View Leaderboard", "zh-CN": "查看排行榜", fr: "Voir le classement", de: "Rangliste ansehen", es: "Ver clasificación" },
} as const;

export function FeaturedHoopers({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const [hoopers, setHoopers] = useState<Hooper[]>([]);

  useEffect(() => {
    let alive = true;
    getTopHoopers<Hooper>(16)
      .then((list) => {
        if (alive) setHoopers(list);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (hoopers.length === 0) return null;

  const avatars = getDistinctAvatars(hoopers);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hoopers.map((hooper, i) => {
          const tier = getTier(hooper.overall, lang);
          const name = getDisplayName(hooper);
          return (
            <Link
              key={hooper.slug}
              href={`/${lang}/hooper?slug=${hooper.slug}`}
              prefetch={false}
              className="glass-card rounded-xl p-5 hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-start gap-3 mb-4">
                <img
                  src={avatars[i]}
                  alt={name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0 border border-white/10"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors truncate">
                    {name}
                  </h3>
                  <p className="text-sm text-[#A8A8B3]">{hooper.archetype}</p>
                </div>
                <div
                  className="border rounded px-2 py-1 font-[family-name:var(--font-space-grotesk)] font-bold flex-shrink-0"
                  style={{
                    color: tier.color,
                    backgroundColor: `${tier.color}20`,
                    borderColor: `${tier.color}30`,
                  }}
                >
                  {hooper.overall}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span
                  className="bg-[#1a1c20] font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-wider px-2 py-1 rounded"
                  style={{ color: tier.color }}
                >
                  {tier.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="mt-6 md:hidden">
        <Link
          href={`/${lang}/leaderboard`}
          className="inline-flex items-center justify-center w-full rounded-xl border border-[#F2CA50]/30 bg-[#F2CA50]/5 px-6 py-3 text-sm font-bold text-[#F2CA50] hover:bg-[#F2CA50]/10 transition-colors"
        >
          {UI.viewLeaderboard[lang]}
        </Link>
      </div>
    </>
  );
}
