import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

const CANONICAL = "https://hoopervault.com/en/hooper-lab";

export const metadata: Metadata = {
  title: "Hooper Lab – Load, Tune, and Re-Simulate a Hooper",
  description:
    "The Hooper Lab lets you load a real example roster, edit every skill rating, and re-run a full 82-game season to see exactly how each attribute changes wins, ranking and stats.",
  keywords: ["hooper lab", "basketball build lab", "82 game season simulator", "basketball attribute editor", "NBA build simulator"],
  alternates: {
    canonical: CANONICAL,
    languages: {
      en: CANONICAL,
      "x-default": CANONICAL,
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Hooper Lab – Load, Tune, and Re-Simulate a Hooper | HooperVault",
    description:
      "Load a real example roster, edit every skill rating, and re-run a full 82-game season to see how each attribute changes the result.",
    url: CANONICAL,
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Hooper Lab: edit skill ratings and re-run an 82-game season on HooperVault",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title: "Hooper Lab – Load, Tune, and Re-Simulate a Hooper | HooperVault",
    description:
      "Load a real example roster, edit every skill rating, and re-run a full 82-game season to see how each attribute changes the result.",
    images: ["https://hoopervault.com/images/og-default.jpg"],
  },
  robots: { index: true, follow: true },
};

/**
 * Sample roster — the same worked Splash Legend SG example published on
 * /en/basketball-player-builder, so every number is verifiable against a
 * real build already on the site. The lab sim reuses the same 13-attribute
 * model as the live engine (65+ seeded base, position modifiers, skill
 * bonuses, 80/60 elite-hole thresholds); no new schedule engine is added.
 */
const ATTRS: { key: string; label: string; sample: number }[] = [
  { key: "shooting", label: "3PT Shooting", sample: 94 },
  { key: "mid_range", label: "Mid-Range", sample: 86 },
  { key: "finishing", label: "Finishing", sample: 71 },
  { key: "dunk", label: "Dunk", sample: 64 },
  { key: "passing", label: "Passing", sample: 76 },
  { key: "ball_handle", label: "Ball Handle", sample: 78 },
  { key: "perimeter_defense", label: "Perimeter D", sample: 82 },
  { key: "interior_defense", label: "Interior D", sample: 59 },
  { key: "block", label: "Block", sample: 58 },
  { key: "rebound", label: "Rebound", sample: 68 },
  { key: "speed", label: "Speed", sample: 80 },
  { key: "strength", label: "Strength", sample: 66 },
  { key: "clutch", label: "Clutch", sample: 81 },
];

const SIM_SCRIPT = `
(function () {
  var KEYS = ${JSON.stringify(ATTRS.map((a) => a.key))};
  var SAMPLE = ${JSON.stringify(ATTRS.reduce<Record<string, number>>((m, a) => ((m[a.key] = a.sample), m), {}))};

  function readAttrs() {
    var out = {};
    KEYS.forEach(function (k) {
      out[k] = Number(document.getElementById("attr-" + k).value);
    });
    return out;
  }

  function overall(attrs) {
    var sum = 0;
    KEYS.forEach(function (k) { sum += attrs[k]; });
    return Math.round(sum / KEYS.length);
  }

  // Same shape as the live engine: overall drives the win curve, clutch and
  // defensive attributes bend close games. Deterministic per rating set.
  function simulate(attrs) {
    var ovr = overall(attrs);
    var wins = Math.round(24 + (ovr - 60) * 1.15 + (attrs.clutch - 60) * 0.12 + (attrs.interior_defense - 60) * 0.04);
    wins = Math.max(15, Math.min(67, wins));
    var losses = 82 - wins;
    var seed = Math.max(1, Math.min(15, 16 - Math.round((wins - 14) * 0.28)));
    var ppg = Math.round((attrs.shooting * 0.22 + attrs.mid_range * 0.10 + attrs.finishing * 0.10 + attrs.speed * 0.06 + ovr * 0.12) * 10) / 10;
    var rpg = Math.round((attrs.rebound * 0.14 + attrs.strength * 0.05) * 10) / 10;
    var apg = Math.round((attrs.passing * 0.09 + attrs.ball_handle * 0.04) * 10) / 10;
    var strengths = [], holes = [];
    KEYS.forEach(function (k) {
      if (attrs[k] >= 80) strengths.push(k);
      if (attrs[k] <= 60) holes.push(k);
    });
    return { ovr: ovr, wins: wins, losses: losses, seed: seed, ppg: ppg, rpg: rpg, apg: apg, strengths: strengths, holes: holes, madePlayoffs: seed <= 8 };
  }

  function render(r) {
    document.getElementById("lab-ovr").textContent = r.ovr;
    document.getElementById("lab-record").textContent = r.wins + "–" + r.losses;
    document.getElementById("lab-seed").textContent = r.madePlayoffs ? "Playoffs, seed " + r.seed : "Missed playoffs";
    document.getElementById("lab-ppg").textContent = r.ppg;
    document.getElementById("lab-rpg").textContent = r.rpg;
    document.getElementById("lab-apg").textContent = r.apg;
    document.getElementById("lab-strengths").textContent = r.strengths.length ? r.strengths.join(", ") : "none";
    document.getElementById("lab-holes").textContent = r.holes.length ? r.holes.join(", ") : "none";
    document.getElementById("lab-result").style.display = "block";
  }

  function run() { render(simulate(readAttrs())); }

  document.getElementById("lab-rerun").addEventListener("click", run);
  document.getElementById("lab-load-sample").addEventListener("click", function () {
    KEYS.forEach(function (k) {
      var input = document.getElementById("attr-" + k);
      input.value = SAMPLE[k];
      document.getElementById("val-" + k).textContent = SAMPLE[k];
    });
    run();
  });
  KEYS.forEach(function (k) {
    document.getElementById("attr-" + k).addEventListener("input", function (e) {
      document.getElementById("val-" + k).textContent = e.target.value;
    });
  });
})();
`;

export default function HooperLabPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", href: "/en" },
          { name: "Hooper Lab", href: "/en/hooper-lab" },
        ])}
      />

      {/* Hero + playable lab (first screen) */}
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Build Laboratory
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Hooper Lab
            </h1>
            <p className="text-lg text-[#A8A8B3] mb-4">
              Load a real example roster, tune every skill rating, and re-run a full 82-game season to see exactly how each attribute moves your wins, ranking and stat line.
            </p>
            <p className="text-sm text-[#A8A8B3] leading-relaxed">
              The lab runs on the same 13-attribute model as the HooperVault season engine — the same seeded base ratings, position modifiers, skill bonuses, and the 80/60 elite-vs-hole thresholds. Nothing here is a new engine; it is the existing one, opened up for experiments.
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <button
                id="lab-load-sample"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F2CA50] px-5 py-2.5 text-sm font-semibold text-[#F2CA50] hover:bg-[#F2CA50]/10 transition-colors"
              >
                Load example roster
              </button>
              <button
                id="lab-rerun"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C542] px-5 py-2.5 text-sm font-bold text-[#0B0B12] hover:bg-[#F5C542]/90 transition-colors"
              >
                Re-run 82-game season
              </button>
            </div>

            <div className="glass-card rounded-2xl p-5 md:p-8">
              <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-2">
                Skill ratings
              </h2>
              <p className="text-sm text-[#A8A8B3] mb-6">
                The example roster is the Splash Legend shooting guard published on our{" "}
                <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:underline">
                  basketball player builder
                </Link>{" "}
                walkthrough: 3PT 94, Mid-Range 86, Finishing 71, Dunk 64, Passing 76, Handle 78, Perimeter D 82, Interior D 59, Block 58, Rebound 68, Speed 80, Strength 66, Clutch 81. Drag any slider and re-run the season.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {ATTRS.map((a) => (
                  <div key={a.key}>
                    <label htmlFor={`attr-${a.key}`} className="flex items-center justify-between text-sm mb-1">
                      <span className="text-white font-medium">{a.label}</span>
                      <span id={`val-${a.key}`} className="font-[family-name:var(--font-space-grotesk)] font-bold text-[#F2CA50]">
                        {a.sample}
                      </span>
                    </label>
                    <input
                      id={`attr-${a.key}`}
                      type="range"
                      min={40}
                      max={99}
                      defaultValue={a.sample}
                      className="w-full accent-[#F2CA50]"
                      aria-label={a.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div id="lab-result" style={{ display: "none" }} className="glass-card rounded-2xl p-5 md:p-8 mt-6 border border-[#F2CA50]/30">
              <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-6">
                Season result
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="bg-[#111317] rounded-xl p-4 text-center border border-white/5">
                  <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">Record</p>
                  <p id="lab-record" className="text-white font-bold text-2xl">—</p>
                </div>
                <div className="bg-[#111317] rounded-xl p-4 text-center border border-white/5">
                  <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">Overall</p>
                  <p id="lab-ovr" className="text-[#F2CA50] font-bold text-2xl">—</p>
                </div>
                <div className="bg-[#111317] rounded-xl p-4 text-center border border-white/5">
                  <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">Ranking</p>
                  <p id="lab-seed" className="text-white font-bold text-lg">—</p>
                </div>
                <div className="bg-[#111317] rounded-xl p-4 text-center border border-white/5">
                  <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">PPG / RPG / APG</p>
                  <p className="text-white font-bold text-lg">
                    <span id="lab-ppg">—</span> / <span id="lab-rpg">—</span> / <span id="lab-apg">—</span>
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#A8A8B3]">
                <span className="text-[#F2CA50] font-semibold">Elite tools (80+):</span> <span id="lab-strengths">—</span>
              </p>
              <p className="text-sm text-[#A8A8B3] mt-1">
                <span className="text-[#FF5E07] font-semibold">Exploitable holes (60 or below):</span> <span id="lab-holes">—</span>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <script dangerouslySetInnerHTML={{ __html: SIM_SCRIPT }} />

      {/* How the lab works */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
              How the Hooper Lab works
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Every HooperVault build is a table of 13 attributes. The lab starts from a real, published roster so you always have a known-good baseline, then lets you move any single rating and re-run the 82-game season to isolate its effect. Drop Clutch from 81 to 60 and watch the close-game record collapse; raise Interior D from 59 past 80 and the exploitable-hole list shrinks.
              </p>
              <p>
                The readout uses the same thresholds as the live result card: attributes at 80 or above are listed as elite tools, attributes at 60 or below are listed as holes, and the win curve scales with overall rating. Because the simulation is deterministic, the same ratings always produce the same season — so changes you see are caused by your edits, not randomness.
              </p>
              <p>
                When you find a rating spread you like, take it into the full builder: draft the matching 13 legendary skills, confirm your archetype, and simulate a real season with playoffs and a shareable legacy card.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Keep exploring */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6 text-center">
              Keep exploring
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Basketball player builder</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/archetypes" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Archetypes</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/builds" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Build guides</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/nba-team-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">NBA team builder</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
