"use client";

import Link from "next/link";
import {
  exampleLineup,
  exampleLineupIntro,
  exampleLineupNote,
} from "@/data/nba-team-builder";

export function NbaTeamBuilder() {
  return (
    <div id="example-lineup" className="max-w-5xl mx-auto">
      <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
        Checkable five-player example
      </h2>
      <p className="text-[#A8A8B3] mb-6 max-w-3xl leading-relaxed">{exampleLineupIntro}</p>
      <ol className="space-y-3 mb-6">
        {exampleLineup.map((player, index) => (
          <li key={player.buildSlug} className="glass-card rounded-xl p-4 md:p-5">
            <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold">
              {index + 1}. {player.slot}
            </p>
            <p className="mt-1 text-lg text-white font-semibold">{player.name}</p>
            <p className="text-sm text-white">
              {player.positionLabel} ({player.position}) · {player.archetype}
            </p>
            <p className="mt-3 text-sm text-[#A8A8B3] leading-relaxed">{player.pairing}</p>
            <p className="mt-3 text-sm">
              <Link href={player.archetypeHref} className="font-semibold text-[#F2CA50] hover:underline">
                {player.archetype} archetype
              </Link>
              <span className="mx-2 text-white/20">|</span>
              <Link href={player.buildHref} className="font-semibold text-[#F2CA50] hover:underline">
                Check {player.buildSlug}
              </Link>
            </p>
          </li>
        ))}
      </ol>
      <p className="text-[#A8A8B3] leading-relaxed mb-6">{exampleLineupNote}</p>
      <nav aria-label="Related English pages" className="text-sm">
        <Link href="/en/basketball-player-builder" className="font-semibold text-[#F2CA50] hover:underline">
          Basketball player builder
        </Link>
        <span className="mx-2 text-white/20">|</span>
        <Link href="/en/archetypes" className="font-semibold text-[#F2CA50] hover:underline">
          Archetypes
        </Link>
        <span className="mx-2 text-white/20">|</span>
        <Link href="/en/builds" className="font-semibold text-[#F2CA50] hover:underline">
          Builds
        </Link>
      </nav>
    </div>
  );
}
