"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { simulateDraftSeason, type DraftPick } from "@/data/nba-draft-simulator";

function parseSeed(value: string): number {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : 1;
}

function CareerDetails({ pick }: { pick: DraftPick }) {
  return (
    <div className="px-4 pb-4 text-sm text-[#A8A8B3]">
      <p className="text-white">
        {pick.prospect.position} · consensus rank {pick.prospect.consensusRank} · talent {pick.prospect.talent}
      </p>
      <dl className="mt-3 grid gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-[10px] uppercase tracking-widest font-bold">Role</dt>
          <dd className="text-white">{pick.career.role}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-widest font-bold">Peak</dt>
          <dd className="text-white">{pick.career.peak}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-widest font-bold">Outcome</dt>
          <dd className="text-white">{pick.career.outcome}</dd>
        </div>
      </dl>
      <p className="mt-4 text-[10px] uppercase tracking-widest font-bold">Eight-year career arc</p>
      <ol className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {pick.career.seasons.map((year) => (
          <li
            key={year.year}
            className={`rounded-lg border px-3 py-2 ${
              year.isPeak
                ? "border-[#F2CA50]/40 bg-[#F2CA50]/10 text-white"
                : "border-white/8 bg-white/[0.03]"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-widest font-bold">Year {year.year}</span>
            <span className="block">
              {year.role}
              {year.isPeak ? " · peak" : ""}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function NbaDraftSimulator() {
  const [seedInput, setSeedInput] = useState("1");
  const [seed, setSeed] = useState(1);
  const season = useMemo(() => simulateDraftSeason(seed), [seed]);
  const first = season.order[0];
  const franchiseStars = season.order.filter((row) => row.career.role === "franchise star").length;

  function applySeed(next: number) {
    const normalized = simulateDraftSeason(next).seed;
    setSeed(normalized);
    setSeedInput(String(normalized));
  }

  return (
    <div id="draft-board" className="max-w-5xl mx-auto">
      <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
        Run one season
      </h2>
      <p className="text-[#A8A8B3] mb-6 max-w-3xl">
        Enter any whole-number seed and run the season. Read the lottery, then the two-round draft order, then open a pick for the career arc: role, peak, and outcome. The same seed always rebuilds the same order and the same arcs.
      </p>
      <form
        className="glass-card rounded-xl p-4 md:p-6 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          applySeed(parseSeed(seedInput));
        }}
      >
        <div className="flex-1">
          <label htmlFor="draft-seed" className="block text-[10px] uppercase tracking-widest text-[#A8A8B3] font-bold mb-2">
            Season seed
          </label>
          <input
            id="draft-seed"
            name="seed"
            type="number"
            inputMode="numeric"
            step={1}
            value={seedInput}
            onChange={(event) => setSeedInput(event.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#1a1c20] px-4 py-3 text-white outline-none focus:border-[#F2CA50]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-lg bg-[#FF5E07] px-5 py-3 font-semibold text-white hover:bg-[#ff752b]"
          >
            Run this season
          </button>
          <button
            type="button"
            className="rounded-lg border border-white/10 px-5 py-3 font-semibold text-white hover:border-[#F2CA50]/40 hover:text-[#F2CA50]"
            onClick={() => applySeed(seed + 1)}
          >
            Another season
          </button>
        </div>
      </form>

      {first ? (
        <p className="mb-6 text-[#A8A8B3]" aria-live="polite">
          Seed {season.seed}: {first.team} draft {first.prospect.name} first overall. This class projects {franchiseStars} franchise-star career arcs.
        </p>
      ) : null}

      <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">
        Lottery
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {season.lottery.map((draw) => (
          <div key={draw.pick} className="glass-card rounded-xl p-4">
            <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold">Lottery pick {draw.pick}</p>
            <p className="mt-1 text-lg text-white font-semibold">{draw.team}</p>
            <p className="text-sm text-[#A8A8B3]">Pre-lottery slot {draw.preLotterySlot}</p>
          </div>
        ))}
      </div>

      {([1, 2] as const).map((round) => (
        <div key={round} className="mb-8">
          <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">
            Round {round} draft order
          </h3>
          <div className="space-y-2">
            {season.order
              .filter((row) => row.round === round)
              .map((row) => (
                <details key={`${season.seed}-${row.pick}`} className="glass-card rounded-xl group">
                  <summary className="cursor-pointer list-none px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-white font-medium">
                      #{row.pick} {row.team} - {row.prospect.name}
                    </span>
                    <span className="text-sm text-[#A8A8B3]">
                      {row.prospect.position} · {row.career.role}
                      <ChevronRight className="ml-2 inline h-4 w-4 group-open:rotate-90 transition-transform" />
                    </span>
                  </summary>
                  <CareerDetails pick={row} />
                </details>
              ))}
          </div>
        </div>
      ))}

      <nav aria-label="Related English pages" className="text-sm">
        <Link href="/en/basketball-player-builder" className="font-semibold text-[#F2CA50] hover:underline">
          Basketball player builder
        </Link>
        <span className="mx-2 text-white/20">|</span>
        <Link href="/en/build-a-bucket-nba-game" className="font-semibold text-[#F2CA50] hover:underline">
          Build a bucket NBA game
        </Link>
        <span className="mx-2 text-white/20">|</span>
        <Link href="/en" className="font-semibold text-[#F2CA50] hover:underline">
          Home
        </Link>
      </nav>
    </div>
  );
}
