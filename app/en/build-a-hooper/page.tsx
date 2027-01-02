import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { HomeBuilderTool } from "@/components/home/HomeBuilderTool";
import {
  JsonLd,
  buildBreadcrumbList,
  buildFAQSchema,
  buildHowToSchema,
} from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Build a Hooper — Free Basketball Player Builder | HooperVault",
  description:
    "Build a hooper for free: pick a position, draft 13 legendary skills, read the archetype your picks produce, and prove the build across an 82-game season.",
  keywords: [
    "build a hooper",
    "build a hooper game",
    "hooper builder",
    "create a basketball player",
    "build your own basketball player",
    "basketball player builder",
    "nba player builder",
    "basketball season simulator",
  ],
  alternates: {
    canonical: "/en/build-a-hooper",
    languages: { en: "/en/build-a-hooper", "x-default": "/en/build-a-hooper" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Build a Hooper — Free Basketball Player Builder",
    description:
      "Pick a position, draft 13 legendary skills, read your archetype, and simulate an 82-game season.",
    url: "/en/build-a-hooper",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

const howToSteps = [
  {
    name: "Pick a Position",
    text: "PG, SG, SF, PF, or C. Each position applies its own modifiers to your base ratings, so the same 13 picks sim differently at different spots.",
  },
  {
    name: "Draft 13 Legendary Skills",
    text: "Every pick adds its bonus to one of 13 attributes. Legendary and epic skills carry the biggest bonuses, so lean on them for the attributes that define your identity.",
  },
  {
    name: "Read Your Archetype",
    text: "The archetype is computed from your picks, not chosen from a list. Shooting and mid-range on top make a Splash Legend; passing and handle make a Floor General. Check yours before you simulate.",
  },
  {
    name: "Simulate 82 Games",
    text: "Run the season, read the stat line, and study the close losses. One more clutch or defensive pick usually fixes a build that keeps losing tight games.",
  },
];

const copyableSkills = [
  "Deep Range",
  "Clutch Shooter",
  "Off-Ball Gravity",
  "Fadeaway Artist",
  "Mamba Mentality",
  "Mamba Focus",
  "Court Vision",
  "No-Look Pass",
  "Basketball IQ",
  "Footwork Master",
  "Perimeter Lock",
  "Fundamental Defense",
  "Rebound Machine",
];

const positionLanes = [
  {
    pos: "PG",
    lane: "Floor General lane",
    body: "Playmaking modifiers. Draft Court Vision and No-Look Pass early, add speed to break defenses down, and spend late picks on shooting so defenders cannot go under every screen.",
  },
  {
    pos: "SG",
    lane: "Splash Legend lane",
    body: "Shooting modifiers. The natural home for a bucket: open with Deep Range and Clutch Shooter, keep the mid-range honest, and finish with one defensive skill to survive 82 games.",
  },
  {
    pos: "SF",
    lane: "Two-Way lane",
    body: "Balanced modifiers. The swing spot — pair shooting picks with Perimeter Lock to build a Two-Way Superstar who scores efficiently and guards the best wing.",
  },
  {
    pos: "PF",
    lane: "Stretch or glass lane",
    body: "Interior and rebounding modifiers. Go stretch four with Deep Range and mid-range picks, or attack the glass with Rebound Machine and strength-oriented skills.",
  },
  {
    pos: "C",
    lane: "Rim Protector lane",
    body: "Block and interior modifiers. Draft Rim Protector, Fundamental Defense, and Rebound Machine, and the paint becomes yours — at the cost of speed.",
  },
];

const archetypeCards = [
  {
    name: "Splash Legend",
    trigger: "Shooting or mid-range on top",
    body: "Deep range, quick release, off-ball gravity. Weak inside — do not draft it expecting rim protection.",
  },
  {
    name: "Two-Way Superstar",
    trigger: "Shooting on top, perimeter defense second",
    body: "Scores efficiently and takes the toughest perimeter assignment. The hardest elite identity to assemble in 13 picks.",
  },
  {
    name: "Floor General",
    trigger: "Passing or ball handle on top",
    body: "Elite vision and creation that makes teammates better. Trades away personal scoring volume.",
  },
  {
    name: "Rim Protector",
    trigger: "Block, interior defense, or rebound on top",
    body: "Erases mistakes at the rim and wins possessions on the glass. Slow in space — stretch teams punish it.",
  },
  {
    name: "Legendary Slasher",
    trigger: "Finishing, dunk, or speed on top",
    body: "Lives above the rim in transition and in the half court. Outside shooting is the trade-off.",
  },
  {
    name: "Versatile Wing",
    trigger: "No attribute left behind",
    body: "Every role covered, nothing below standard. Hardest to weight correctly and easiest to leave mediocre.",
  },
];

const faqs = [
  {
    question: "What does build a hooper mean?",
    answer:
      "In basketball slang, a hooper is a genuine, complete player — someone who can really hoop. Building a hooper means creating one from scratch: choose a position, draft the skills that set the ratings, read the identity your picks produce, and back it up with results. HooperVault is a free browser game built around exactly that loop.",
  },
  {
    question: "How do I build a hooper for free?",
    answer:
      "Open the HooperVault builder, pick one of five positions, draft 13 legendary skills across 13 rounds, and simulate a full 82-game season with playoffs. No download, no account, and no cost.",
  },
  {
    question: "What skills should I pick first when building a hooper?",
    answer:
      "Start with the two attribute pools that define your identity. A shooter opens with Deep Range, Clutch Shooter, and Off-Ball Gravity; a playmaker opens with Court Vision and No-Look Pass; a rim protector opens with Rim Protector and Rebound Machine. Spend the remaining picks on clutch, speed, and at least one defensive skill.",
  },
  {
    question: "What is the best hooper build?",
    answer:
      "There is no single best build. The strongest hoopers commit to one identity and keep all 13 picks consistent with it — a 75-overall build with perfect internal consistency beats an 85-overall build with contradictory picks. Pick the style you enjoy simulating and optimize within it.",
  },
  {
    question: "Can I share the hooper I build?",
    answer:
      "Yes. After the season simulation, your build becomes a permanent legacy card with full attribute ratings, season stats, playoff results, and awards. Share the link or download the card image.",
  },
  {
    question: "Is this an official NBA game?",
    answer:
      "No. HooperVault is an independent fan-made project and is not affiliated with, endorsed by, or connected to the NBA, NBPA, 2K, or any basketball organization. Player names and skill references are used for entertainment and informational purposes only.",
  },
];

export default function BuildAHooperPage() {
  return (
    <>
      {/* JSON-LD */}
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", href: "/en" },
          { name: "Build a Hooper", href: "/en/build-a-hooper" },
        ])}
      />
      <JsonLd
        data={buildHowToSchema(
          "How to Build a Hooper",
          "Create a complete basketball player in four steps: pick a position, draft 13 legendary skills, read your archetype, and simulate an 82-game season.",
          howToSteps
        )}
      />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-20 pb-16 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-4">
              Free Basketball Player Builder
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Build a Hooper
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              A real hooper is more than one maxed-out rating. Pick a position, draft 13 legendary
              skills that reinforce a single identity, read the archetype your picks produce, and
              prove the build across a full 82-game season — free, in your browser, no sign-up.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button asChild href="/en/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">
                  Build Your Hooper <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
              <Button asChild href="#how-to-build" variant="outline" size="xl">
                <span className="flex items-center gap-2">
                  How to Build One <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { value: "13", label: "Skill Picks" },
                { value: "30", label: "Legendary Teams" },
                { value: "6", label: "Archetypes" },
                { value: "82", label: "Game Season" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* What it means */}
      <Section className="border-b border-white/8">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              What Does It Mean to Build a Hooper?
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                In basketball slang, a hooper is a genuine player — someone who can really hoop,
                not just a tall body or a highlight clip. Building a hooper means making the
                decisions a general manager and a player make together: choose a position, commit
                to an identity, rate the abilities honestly, and back it all up over a season.
              </p>
              <p>
                HooperVault turns that into a browser game. Each round you pick one legend and
                steal one skill; after 13 rounds your attribute ratings are set, the tool computes
                which of six archetypes your picks produce, and your player enters an 82-game
                season with playoffs. The result becomes a shareable legacy card — ratings, season
                stats, playoff journey, awards, and story.
              </p>
              <p>
                The draft is where the game lives. A build that stacks every pick into one category
                looks unstoppable on the card and falls apart over a long schedule. A build where
                every pick reinforces the same play style keeps winning when the games get tight.
                That balance — not the biggest single number — is what it means to build a hooper.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Four steps */}
      <Section id="how-to-build">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              How to Build a Hooper in 4 Steps
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Four decisions stand between a blank card and a finished build. Each one is
              reversible until you simulate — after that, the season tells the truth.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div
                key={step.name}
                className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors"
              >
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">
                  {step.name}
                </h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Step 1 in detail: position */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Step 1 in Detail: Pick the Position Your Identity Needs
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-8">
              Position is the cheapest edge in the draft. Each of the five spots applies its own
              modifiers — a center gets interior help, a guard gets playmaking help — so position
              and skill picks compound. The same 13 shooting picks sim as a dangerous scorer at SG
              and as a size mismatch at PF.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {positionLanes.map((lane) => (
                <div key={lane.pos} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-1">
                    {lane.pos} · {lane.lane}
                  </h3>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{lane.body}</p>
                </div>
              ))}
            </div>
            <p className="text-[#A8A8B3] leading-relaxed mt-8">
              A wrong position does not ruin a build, but it wastes modifiers your identity paid
              for. If you already know the archetype you want, start from its natural lane: Splash
              Legends draft at SG, Floor Generals at PG, Rim Protectors at C, and Two-Way
              Superstars at SF.
            </p>
          </div>
        </Container>
      </Section>

      {/* Step 2 in detail: weighting */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Step 2 in Detail: Weight the 13 Picks Around One Identity
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                The 13 picks spread across five pools: Shooting (3PT, mid-range), Finishing
                (finishing, dunk), Playmaking (passing, ball handle), Defense (perimeter, interior,
                block, rebound), and Mental (clutch, speed, basketball IQ). Individually the picks
                are small; the weighting between pools is the build.
              </p>
              <p>
                The rule of thumb: commit 7–9 picks to the two pools that define your identity, and
                spend the remaining 4–6 on support — at least one clutch skill for close games,
                enough speed to stay involved in transition, and one defensive skill so an 82-game
                schedule has nothing to exploit.
              </p>
              <p>
                Tier matters too. Legendary and epic skills carry the largest bonuses; rare skills
                add small ones. Two rare picks is a rounding error — five rare picks is five wasted
                rounds.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Copyable build */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              A Copyable 13-Pick Hooper Build
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-6">
              Want a working build on the first try? Take SG, then draft these thirteen skills in
              whatever order the rounds offer:
            </p>
            <div className="flex flex-wrap gap-2">
              {copyableSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-[#A8A8B3] leading-relaxed mt-6">
              This weighting lands as a Splash Legend: elite shooting and mid-range, real clutch
              for the fourth quarter, and enough defense to survive 82 games. When an exact pick is
              not offered in a round, take the closest skill in the same pool — the weighting
              produces the archetype, not the individual name.
            </p>
            <div className="mt-8 text-center">
              <Button asChild href="/en/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Try This Build Now <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Step 3 in detail: archetypes */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Step 3 in Detail: Read the Archetype Your Picks Produce
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Archetypes are computed from your ratings, not selected from a list. After pick 13,
              the tool reads your top attributes and assigns the identity that fits them.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {archetypeCards.map((card) => (
              <div key={card.name} className="glass-card rounded-xl p-5">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-1">
                  {card.name}
                </h3>
                <p className="text-xs text-white/60 font-[family-name:var(--font-space-grotesk)] mb-2">
                  {card.trigger}
                </p>
                <p className="text-sm text-[#A8A8B3] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
          <p className="text-[#A8A8B3] leading-relaxed max-w-3xl mx-auto mt-8 text-center">
            Unhappy with the verdict? Shift two or three picks between pools and the archetype
            flips to its nearest neighbor. Each archetype also unlocks its own badges, which
            amplify the same attributes in the season sim — so read the result before you run 82
            games.
          </p>
        </Container>
      </Section>

      {/* Embedded builder */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Build a Hooper Right Here
            </h2>
            <p className="mt-4 text-[#A8A8B3] leading-relaxed">
              This quick builder runs on the same ratings engine: pick a position, steal 13
              legendary skills, and simulate the season. Not sure yet? Auto-fill drafts a legal
              build in one click. Want the full 13-round draft with legendary teams and Blind
              mode?{" "}
              <Link
                href="/en/build/mode"
                className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors"
              >
                Open the full builder
              </Link>
              .
            </p>
          </div>
          <HomeBuilderTool />
        </Container>
      </Section>

      {/* Common mistakes */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Five Mistakes That Break a Hooper Build
            </h2>
            <ul className="space-y-3 mt-4">
              <li className="flex items-start gap-2 text-[#A8A8B3]">
                <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                <span>
                  <strong className="text-white">One-dimensional picks.</strong> All 13 skills
                  into shooting feels dominant on the card; the season sim evaluates builds
                  holistically and exposes the holes.
                </span>
              </li>
              <li className="flex items-start gap-2 text-[#A8A8B3]">
                <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                <span>
                  <strong className="text-white">Skipping clutch.</strong> Close games are
                  decided by the clutch attribute. One mental skill is the difference between a
                  first-round exit and a title run.
                </span>
              </li>
              <li className="flex items-start gap-2 text-[#A8A8B3]">
                <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                <span>
                  <strong className="text-white">Zero defense.</strong> A build that gives up as
                  much as it scores cannot survive 82 games. One perimeter or interior skill keeps
                  the schedule honest.
                </span>
              </li>
              <li className="flex items-start gap-2 text-[#A8A8B3]">
                <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                <span>
                  <strong className="text-white">Drafting by name recognition.</strong> In Blind
                  mode the ratings are hidden — pick by what each skill adds to your identity, not
                  by whose name is on it.
                </span>
              </li>
              <li className="flex items-start gap-2 text-[#A8A8B3]">
                <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                <span>
                  <strong className="text-white">
                    Simulating without reading the archetype.
                  </strong>{" "}
                  Check what your 13 picks actually produce first; two or three shifted picks often
                  land a better-fitting identity.
                </span>
              </li>
            </ul>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-8 text-center">
              Build a Hooper: Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                    {faq.question}
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-[#A8A8B3] text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Final CTA + internal links */}
      <Section>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Ready to Build Your Hooper?
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              13 skill picks. 30 legendary teams. 82 games. One legacy card.
            </p>
            <Button asChild href="/en/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Build Your Hooper <ChevronRight className="h-5 w-5" />
              </span>
            </Button>

            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
                Explore More
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { href: "/en/guides", label: "Vault Playbook: How to Build a Hooper" },
                  {
                    href: "/en/blog/build-a-bucket-nba-game",
                    label: "Build a Bucket: Draft a Scorer That Lasts",
                  },
                  { href: "/en/blog/how-to-get-99-overall", label: "How to Get a 99 Overall Hooper" },
                  { href: "/en/basketball-player-builder", label: "Basketball Player Builder" },
                  { href: "/en/build-a-player-nba", label: "Build a Player NBA: How to Create Your Own Player" },
                  { href: "/en/builds", label: "20 Optimized Build Guides" },
                  { href: "/en/archetypes", label: "All Six Archetypes" },
                  { href: "/en/hooper-lab", label: "Hooper Lab: Tweak a Build and Re-Sim the Season" }
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
                  >
                    <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                      {link.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
