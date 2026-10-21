"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trophy, ChevronRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { getTopHoopers } from "@/lib/leaderboard-client";

type HooperLite = {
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

/** Podium avatars must be visually distinct: if hash assigns a duplicate,
 * walk forward to the next free cartoon avatar. */
function getDistinctAvatars(hoopers: HooperLite[]): string[] {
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

function displayName(h: HooperLite): string {
  if (h.first_name && h.last_name) return `${h.first_name} ${h.last_name}`;
  if (h.first_name) return h.first_name;
  if (h.last_name) return h.last_name;
  return h.slug.split("-")[0].toUpperCase() + " Builder";
}

const RANK_COLORS = ["#F2CA50", "#C0C0C8", "#CD7F32"];

const UI = {
  todayTop: { en: "Today's Top Hoopers", "zh-CN": "今日最佳球员", fr: "Meilleurs Hoopers du jour", de: "Top Hoopers des Tages", es: "Mejores Hoopers del día" },
  live: { en: "· Live", "zh-CN": "· 实时数据", fr: "· En direct", de: "· Live", es: "· En directo" },
} as const;

export function TopHoopersToday({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const [hoopers, setHoopers] = useState<HooperLite[]>([]);

  useEffect(() => {
    let alive = true;
    getTopHoopers<HooperLite>(3)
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
    <div className="w-full max-w-md mx-auto md:mx-0 mt-4">
      <div className="flex items-center gap-2 mb-2 px-1">
        <Trophy className="h-4 w-4 text-[#F2CA50]" />
        <span className="font-[family-name:var(--font-anton)] text-sm uppercase tracking-widest text-[#F2CA50]">
          {UI.todayTop[lang]}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-white/40">
          {UI.live[lang]}
        </span>
      </div>
      <div className="space-y-1">
        {hoopers.map((h, i) => (
          <Link
            key={h.slug}
            href={`/${lang}/hooper?slug=${h.slug}`}
            prefetch={false}
            className="flex items-center gap-3 rounded-lg border border-white/8 bg-white/[0.03] hover:bg-white/[0.07] hover:border-[#F2CA50]/30 transition-all px-3 py-2 group"
            onClick={() => trackEvent("top_hooper_click", { rank: i + 1, overall: h.overall, lang })}
          >
            <span
              className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold w-6 text-center"
              style={{ color: RANK_COLORS[i] || "#A8A8B3" }}
            >
              {i + 1}
            </span>
            <img
              src={avatars[i]}
              alt={displayName(h)}
              className="w-8 h-8 rounded-full object-cover border border-white/10 flex-shrink-0"
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <div className="min-w-0 flex-1 text-left">
              <div className="font-[family-name:var(--font-anton)] text-sm text-white uppercase tracking-wide truncate group-hover:text-[#F2CA50] transition-colors">
                {displayName(h)}
              </div>
              <div className="text-[10px] text-[#A8A8B3] truncate">{h.archetype}</div>
            </div>
            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">
              {h.overall} OVR
            </span>
            <ChevronRight className="h-4 w-4 text-white/30 group-hover:text-[#F2CA50] transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
