import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildItemListSchema, buildFAQSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BUILDS } from "@/data/seo-content";
import { HomeBuilderTool } from "@/components/home/HomeBuilderTool";

export const metadata: Metadata = {
  title: "Build Guides",
  description: "Browse the best basketball player builds for HooperVault. Shooter, defender, slasher, playmaker, and all-around superstar builds with recommended skills.",
  alternates: {
    canonical: "/en/builds",
    languages: {
      en: "/en/builds",
      "zh-CN": "/zh-CN/builds",
      fr: "/fr/builds",
      de: "/de/builds", es: "/es/builds",
      "x-default": "/en/builds",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Build Guides",
    description: "Browse the best basketball player builds for HooperVault. Shooter, defender, slasher, playmaker, and all-around superstar builds.",
    url: "/en/builds",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const FEATURED_BUILDS = [
  {
    slug: "best-defensive-build",
    heading: "The best defensive build: the anchor",
    role: "This is the eraser at the back of the defense. Block and interior defense are its calling cards, rebounding finishes every stop, and the whole point is to turn the paint into a no-fly zone over an 82-game season. Start from the rim protector build preset and adjust from there.",
    suits: "It suits players who like winning ugly — grinding out stops, owning the glass and letting the scoreboard take care of itself. If you would rather force a miss than hit a shot, this is your build.",
    tradeOff: "The real trade-off: you give up almost all shooting. A defensive center barely makes threes, and late-game possessions where you need a bucket will run through someone else. You accept a quiet scoring line in exchange for consistency — defense does not have cold nights.",
  },
  {
    slug: "rim-protector-build",
    heading: "The rim protector build: pure paint control",
    role: "A purer version of the defensive idea: everything is pushed into block, interior defense, rebound and strength. Where the best defensive build can bend toward a two-way shape, the rim protector build stays home and guards the rim.",
    suits: "It suits centers who love the physical side — walling up at the rim, absorbing contact in the post and clearing the defensive glass. Sim coaches who want a stable defensive floor night after night will like this one.",
    tradeOff: "The real trade-off: speed and perimeter scoring are close to gone. Guards will pull you away from the rim in space, and you will almost never be the bailout scorer when the offense stalls.",
  },
  {
    slug: "three-point-specialist-build",
    heading: "The three-point specialist build: spacing incarnate",
    role: "One job: shoot. The three-point specialist build maxes out shooting first, then adds just enough movement and clutch to fire from anywhere off the catch. Its gravity alone warps a defense.",
    suits: "It suits players who love off-ball basketball — sprinting to the corner, punishing closeouts and watching the defense choose between doubling the ball or leaving you open.",
    tradeOff: "The real trade-off: defense and physicality are nearly empty. Strong wings will hunt you on the other end, and if your shot is not falling your contribution that night is close to zero.",
  },
  {
    slug: "best-shooter-build",
    heading: "The best basketball shooter build: scoring with balance",
    role: "The broader version of the shooting path: elite three-point range with a real mid-range game and clutch shot-making on top. If the specialist is a one-trick sniper, the best basketball shooter build is a full perimeter scoring package.",
    suits: "It suits players who want to be the go-to scorer in late-game moments without living only beyond the arc — pull-ups, catch-and-shoot, and open threes all live here.",
    tradeOff: "The real trade-off: spreading points across shooting, mid-range and clutch means finishing and playmaking stay modest. You score from the perimeter or not much at all, and you will not create for teammates the way a floor general does.",
  },
];

const FAQS = [
  {
    q: "How does the builder decide my build's archetype?",
    a: "Your archetype comes from the 13 skills you pick, not from a menu. Stack block and interior defense and you land as a Rim Protector; stack shooting and mid-range and you become a Splash Legend. If you do not like the result, swap two or three skills and the archetype usually flips.",
  },
  {
    q: "What is the default build preset on this page?",
    a: "The builder below loads with the best basketball shooter build as its default preset — a balanced perimeter scorer — but every featured build above links to its own preset so you can start from defense, rim protection or three-point shooting instead.",
  },
  {
    q: "Can a defensive build actually win in the season sim?",
    a: "Yes. Win probability scales with your overall rating across all 13 skills, and rebounding and interior defense feed directly into your per-game stat line, so a maxed-out defensive build competes like any other high-rated build.",
  },
  {
    q: "Do I need to copy the attribute numbers from the detail pages?",
    a: "No. Each detail page lists the full attribute allocation; here you only pick a starting identity. Hit the preset link and the recommended 13 skills are loaded into the builder for you, ready to customize before the season starts.",
  },
];

export default function BuildGuidesIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }, { name: "Build Guides", href: "/en/builds" }])} />
      <JsonLd data={buildItemListSchema(BUILDS.map(b => ({ name: b.title, url: `/en/builds/${b.slug}` })))} />
      <JsonLd data={buildFAQSchema(FAQS.map(f => ({ question: f.q, answer: f.a })))} />

      {/* First screen: the builder itself, with a default build preset ready to start */}
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-12">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center mb-8">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Build Library
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Build Guides
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Find the best basketball player builds, from sharpshooters to defensive monsters — or steal your 13 skills right here and start building.
            </p>
          </div>

          <div className="relative z-10">
            <HomeBuilderTool />
          </div>

          <div className="relative z-10 mt-8 max-w-3xl mx-auto">
            <p className="text-center text-xs uppercase tracking-widest text-[#A8A8B3] mb-3">
              Or start from a default build preset
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/en/build/mode?preset=best-shooter-build" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Default preset: Best Basketball Shooter Build</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/build/mode?preset=best-defensive-build" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Default preset: Best Defensive Build</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Each build type: role, who it suits, one real trade-off */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-8">
              Four builds, one honest trade-off each
            </h2>
            <div className="space-y-12">
              {FEATURED_BUILDS.map((b) => (
                <article key={b.slug}>
                  <h3 className="font-[family-name:var(--font-anton)] text-xl md:text-2xl text-white uppercase tracking-wide mb-4">
                    {b.heading}
                  </h3>
                  <div className="space-y-3 text-[#A8A8B3] leading-relaxed">
                    <p>{b.role}</p>
                    <p><span className="text-white font-semibold">Who it suits:</span> {b.suits}</p>
                    <p><span className="text-white font-semibold">{b.tradeOff.split(":")[0]}:</span>{b.tradeOff.slice(b.tradeOff.indexOf(":") + 1)}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link href={`/en/builds/${b.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                      Full build guide <ChevronRight className="h-4 w-4" />
                    </Link>
                    <Link href={`/en/build/mode?preset=${b.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-[#F2CA50] transition-colors">
                      Open in builder <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* How to choose between play styles */}
      <Section className="bg-[#111317]/50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
              How to choose: what defense, shooting and playmaking cost you
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                <span className="text-white font-semibold">Defense</span> costs you scoring. Every point in block, interior defense and rebound is a point not in shooting or finishing — the <Link href="/en/builds/best-defensive-build" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">best defensive build</Link> wins with stops and the glass, not highlights.
              </p>
              <p>
                <span className="text-white font-semibold">Shooting</span> costs you toughness. The three-point specialist build bends the floor but cannot survive physical matchups, and the best basketball shooter build still gives up finishing and playmaking to afford its range.
              </p>
              <p>
                <span className="text-white font-semibold">Playmaking</span> costs you volume. A floor general raises everyone else's numbers while accepting a quieter scoring line — the assist replaces the bucket as your currency.
              </p>
              <p>
                There is no build that maxes two of these at once without paying elsewhere. Pick the currency you enjoy most — stops, buckets or assists — build toward it, and simulate a season to see what the trade actually looks like. When you are ready, open the <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">build a nba player</Link> tool, draft your 13 skills and watch the overall rating settle. For more context, read our <Link href="/en/build-a-bucket-nba-game" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">build a bucket nba game</Link> guide.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Full library */}
      <Section>
        <Container>
          <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6 text-center">
            The full build library
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BUILDS.slice(0, 15).map((build) => (
              <Link
                key={build.slug}
                href={`/en/builds/${build.slug}`}
                className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
                      {build.title}
                    </h3>
                    <p className="text-sm text-[#A8A8B3] mt-1">{build.archetype} · {build.position}</p>
                  </div>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F2CA50]">{build.potentialOvr}+</span>
                </div>
                <p className="text-sm text-[#A8A8B3] line-clamp-2">{build.description}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-[#F2CA50]">
                  View Build <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-2 max-w-2xl mx-auto">
            <Link href="/en/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">How to Get 99 Overall</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">build a nba player</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="bg-[#111317]/50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
              FAQ
            </h2>
            <div className="space-y-6">
              {FAQS.map((f) => (
                <div key={f.q}>
                  <h3 className="text-white font-bold mb-1">{f.q}</h3>
                  <p className="text-[#A8A8B3] text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Closing: back to the tool */}
      <Section>
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
              Take your build back to the tool
            </h2>
            <p className="text-[#A8A8B3] mb-6">
              You have picked a play style and seen its trade-off. Now steal your 13 skills, watch the overall rating settle, and simulate a season to prove it.
            </p>
            <Button asChild href="/en/build/mode" variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2">Start Building <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
