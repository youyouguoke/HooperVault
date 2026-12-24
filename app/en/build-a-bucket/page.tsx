import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Build a Bucket – How to Construct a Scorer That Lasts 82 Games | HooperVault",
  description:
    "What does build a bucket mean? Learn how to build a bucket — a scorer with durable physical load, shot selection, skill balance, and data review — then test it free in HooperVault's 82-game season simulator.",
  keywords: [
    "build a bucket",
    "what is a bucket basketball",
    "bucket scorer build",
    "basketball player builder",
    "82 game season scorer",
    "shot selection",
    "workload management basketball",
  ],
  alternates: {
    canonical: "/en/build-a-bucket",
    languages: {
      en: "/en/build-a-bucket",
      "x-default": "/en/build-a-bucket",
    },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Build a Bucket – How to Construct a Scorer That Lasts 82 Games | HooperVault",
    description:
      "What does build a bucket mean? Learn how to construct a scorer with durable workload, shot selection, and clutch — then test it free in the 82-game season simulator.",
    url: "/en/build-a-bucket",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const faqs = [
  {
    question: "What does build a bucket mean in basketball?",
    answer:
      "In basketball slang, a bucket is a scorer — the player a team relies on to put points on the board. To build a bucket means to construct a player whose skills, shot selection, and physical workload all support reliable scoring across a full season, not just one hot night.",
  },
  {
    question: "How do I build a bucket that lasts 82 games?",
    answer:
      "Balance four things: scoring skills (3PT, mid-range, finishing), creation (ball handle), clutch, and a physical workload you can sustain. Builds that chase one elite rating without creation or conditioning fade late in the season simulation.",
  },
  {
    question: "Is HooperVault a free way to build a bucket?",
    answer:
      "Yes. HooperVault is a free browser-based basketball player builder: you draft 13 skills from legendary players, discover your archetype, and simulate a full 82-game season to see whether your build actually scores.",
  },
  {
    question: "What attributes matter most for a bucket build?",
    answer:
      "Shooting (3PT and mid-range), finishing, and clutch form the scoring core. Ball handle raises shot quality by creating separation, and speed or strength keeps the scoring load sustainable across 82 games.",
  },
  {
    question: "How is this different from a build a bucket NBA game?",
    answer:
      "A build a bucket NBA game lets you draft a custom scorer and test it. HooperVault follows the same idea with a 13-round legend draft and an 82-game season simulator. For game-specific mechanics, read the Build a Bucket NBA Game guide.",
  },
];

const howToSteps = [
  {
    name: "Define the Scoring Identity",
    text: "Decide if your bucket lives at the rim, in the mid-range, or beyond the arc. Every later pick should reinforce that identity.",
  },
  {
    name: "Load the Scoring Core",
    text: "Spend your first 5-6 picks on 3PT, mid-range, and finishing so the build can score from its chosen zones every night.",
  },
  {
    name: "Add Creation and Clutch",
    text: "Draft ball handle to raise shot quality and at least one clutch skill so close games still end in your column.",
  },
  {
    name: "Manage the Physical Load",
    text: "Keep enough speed and strength that the scoring workload stays sustainable across an 82-game season simulation.",
  },];

export default function BuildABucketPage() {
  return (
    <>
      {/* JSON-LD Schemas */}
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", href: "/en" },
          { name: "Build a Bucket", href: "/en/build-a-bucket" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          title: "Build a Bucket – How to Construct a Scorer That Lasts 82 Games",
          description:
            "What does build a bucket mean? Learn how to construct a durable scorer with shot selection, skill balance, and workload management.",
          url: "/en/build-a-bucket",
        })}
      />
      <JsonLd data={buildFAQSchema(faqs)} />
      <JsonLd
        data={buildHowToSchema(
          "How to Build a Bucket",
          "Construct a scorer that survives 82 games by balancing scoring skills, creation, clutch, and physical workload.",
          howToSteps
        )}
      />

      {/* ==================== HERO ==================== */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-20 pb-16 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-4">
              Basketball Scorer Construction Guide
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Build a Bucket
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              A bucket is a scorer — the player your team leans on for points. Here is what it
              really takes to build a bucket that holds up for all 82 games, not just one night.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild href="/en/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">
                  Build Your Bucket Free <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
              <Button asChild href="#what-is-a-bucket" variant="outline" size="xl">
                <span className="flex items-center gap-2">
                  What Is a Bucket? <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== WHAT IS A BUCKET ==================== */}
      <Section id="what-is-a-bucket">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              What Does Build a Bucket Mean?
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                In basketball slang, getting a bucket means scoring. Calling someone <em className="text-white not-italic font-semibold">a bucket</em> means
                they are a reliable scorer — the player opponents game-plan around and teammates
                look for when possession matters. To build a bucket is to construct that kind of
                player deliberately: skills, shot selection, and workload all pointed at one job,
                putting points on the board.
              </p>
              <p>
                The phrase also describes a genre of player-builder games where you draft a custom
                scorer and test the result. HooperVault is a free browser version of that idea:
                you draft 13 skills from legendary players, your attribute profile forms
                automatically, and your creation plays a full 82-game season so the scoring claim
                gets proven or exposed.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 82-GAME SCORER ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              How to Build a Bucket That Plays All 82
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  1. Manage the Physical Load
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Real buckets do not just score — they stay available. In the builder, that means
                  keeping speed and strength at levels that let a heavy scoring workload hold up
                  across the season instead of fading in the back-to-back stretch. A build with a
                  95 shooting rating and 60 speed produces highlight nights and empty weeks.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  2. Fill the Skill Gaps That Create Shots
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Scoring ratings decide whether a made shot goes in; ball handle decides whether
                  a good shot exists at all. Draft at least one creation skill so your bucket can
                  generate separation instead of depending on the system to feed him.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  3. Choose Shots, Not Just Ratings
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Commit to two or three scoring zones — rim, mid-range, or three — and stack the
                  matching skills. A bucket who takes efficient shots from his strongest zones
                  outscores a build with four mediocre scoring ratings spread across the board.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  4. Pay the Clutch Tax
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Close games are where buckets earn the name. One clutch skill in your 13-round
                  draft is the difference between a scorer with big averages and a scorer with a
                  winning record.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  5. Read the Data, Then Redraft
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  After the 82-game simulation, study what actually happened: points per game,
                  efficiency, record in close games, playoff exit point. If the volume was there
                  but the efficiency was not, add creation. If close games slipped, add clutch.
                  Let the data drive the next draft instead of chasing a bigger number.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== TRY IT IN HOOPERVAULT ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Build Your Bucket in HooperVault
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Everything above is testable free in the{" "}
                <Link href="/en" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                  HooperVault player builder
                </Link>
                . Pick a position, draft 13 legendary skills across the scoring core, creation,
                and clutch, and your attribute profile forms automatically into one of six
                archetypes — Splash Legend for perimeter buckets, Legendary Slasher for rim
                attacks.
              </p>
              <p>
                Then run the full 82-game season. If you want the step-by-step draft mechanics —
                how each round works, which legends to target, how the season sim grades your
                build — the{" "}
                <Link
                  href="/en/build-a-bucket-nba-game"
                  className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors"
                >
                  Build a Bucket NBA Game guide
                </Link>{" "}
                walks through it round by round.
              </p>
            </div>

            {/* Internal Links */}
            <div className="mt-10 grid gap-3 md:grid-cols-2">
              <Link
                href="/en"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  HooperVault Player Builder
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link
                href="/en/build-a-bucket-nba-game"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  Build a Bucket NBA Game Guide
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== FAQ ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">
              Build a Bucket FAQ
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    {faq.question}
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-[#A8A8B3] leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== RELATED READING ==================== */}
      <Section className="border-t border-white/8">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">
              Related Reading
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              <Link
                href="/en/buildabucket"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  Buildabucket — Build Your Own Bucket Game
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link
                href="/en/build-a-bucket-nba-game"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  Build a Bucket NBA Game Guide
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-[#A8A8B3] leading-relaxed">
              This guide covers the scorer-construction angle: what a bucket is and how to build
              one that lasts 82 games. The{" "}
              <Link href="/en/buildabucket" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                buildabucket page
              </Link>{" "}
              takes a different angle — building your own bucket tool or game from scratch.
            </p>
          </div>
        </Container>
      </Section>

      {/* ==================== FINAL CTA ==================== */}
      <Section>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Ready to Build Your Bucket?
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              13 skill picks. 82 games. See if your scorer survives the season.
            </p>
            <Button asChild href="/en/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Start Building <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
