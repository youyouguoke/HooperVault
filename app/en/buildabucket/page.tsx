import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, Wrench, Gamepad2, BookOpen } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildArticleSchema, buildFAQSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Buildabucket – Build Your Own Bucket Player, Tool & Game | HooperVault",
  description:
    "Buildabucket: the player-built bucket concept. Learn how to buildabucket of your own — draft legendary skills, shape a custom scorer, and test it across a full 82-game season in HooperVault's free basketball player builder.",
  keywords: [
    "buildabucket",
    "build a bucket",
    "bucket player builder",
    "build your own bucket",
    "custom bucket player",
    "basketball player builder",
    "bucket game",
  ],
  alternates: {
    canonical: "/en/buildabucket",
    languages: {
      en: "/en/buildabucket",
      "x-default": "/en/buildabucket",
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Buildabucket – Build Your Own Bucket Player, Tool & Game | HooperVault",
    description:
      "Buildabucket: create your own bucket player by drafting legendary skills and test it in an 82-game season. Free browser-based basketball player builder.",
    url: "/en/buildabucket",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const faqs = [
  {
    question: "What does buildabucket mean?",
    answer:
      "Buildabucket (written as one word) describes the same idea as build a bucket: constructing your own bucket — a custom basketball scorer you design from scratch. On HooperVault it means using the free player builder to draft 13 legendary skills, shape a scorer, and prove it across an 82-game season.",
  },
  {
    question: "How do I buildabucket on HooperVault?",
    answer:
      "Pick a position, draft 13 skills from legendary players, let your attribute profile form automatically, and run the 82-game season simulation. The whole loop takes about two minutes and needs no sign-up.",
  },
  {
    question: "Is buildabucket different from build a bucket?",
    answer:
      "They point at the same goal — building a scorer. This page covers the player-built tool and game angle: how you actually construct your own bucket player. The Build a Bucket guide covers the strategy angle: workload, shot selection, and how to make a scorer last 82 games.",
  },
  {
    question: "Is the buildabucket tool free?",
    answer:
      "Yes. HooperVault is a free browser-based basketball player builder. No download, no account, no payment — draft, build, simulate, and share your legacy card.",
  },
];

export default function BuildABucketOneWordPage() {
  return (
    <>
      {/* JSON-LD Schemas */}
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", href: "/en" },
          { name: "Buildabucket", href: "/en/buildabucket" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          title: "Buildabucket – Build Your Own Bucket Player, Tool & Game",
          description:
            "Buildabucket: how players construct their own bucket — a custom scorer built from legendary skills and proven in an 82-game season simulation.",
          url: "/en/buildabucket",
        })}
      />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* ==================== HERO ==================== */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-20 pb-16 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-4">
              Player-Built Bucket · Free Browser Tool
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Buildabucket
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Buildabucket is the hands-on way to make a scorer: you draft the skills, the attribute
              table forms itself, and an 82-game season decides whether your bucket is real.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild href="/en/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">
                  Buildabucket Now <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">
                  How It Works <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== WHAT BUILDABUCKET MEANS ==================== */}
      <Section id="what-buildabucket-means">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              What Buildabucket Means
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                A bucket is a scorer — the player your team leans on when points matter. Written as
                one word, <em className="text-white not-italic font-semibold">buildabucket</em> is what
                players type when they want to go make one themselves: not read about scoring theory,
                but actually construct a custom bucket player and put it on the floor.
              </p>
              <p>
                That construction is exactly what HooperVault is built for. It is a free browser-based
                basketball player builder: choose a position, draft 13 skills from legendary players,
                and your attribute profile forms automatically into one of six archetypes. Then the
                season simulator runs your creation through 82 games plus playoffs, so the scoring
                claim gets proven or exposed by data, not opinion.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== HOW TO BUILDABUCKET ==================== */}
      <Section id="how-it-works" className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              How to Buildabucket, Step by Step
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  1. Pick the Position
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  PG, SG, SF, PF, or C. The position applies small modifiers to every attribute, so
                  decide the role your bucket plays before you draft a single skill. A scoring guard
                  and a paint-scoring forward buildabucket in very different ways.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  2. Draft the Scoring Core
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Your first picks should fund the scoring identity: three-point shooting, mid-range,
                  and finishing form the core, with ball handle raising the quality of the shots your
                  bucket actually gets. Every remaining pick either reinforces that identity or
                  dilutes it.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  3. Let the Archetype Emerge
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  You never choose an archetype directly. Stack shooting and your build reads as a
                  Splash Legend; stack finishing and speed and it reads as a Legendary Slasher. Your
                  13 picks speak for themselves in the final attribute table.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50] uppercase tracking-wide mb-2">
                  4. Test It Over 82 Games
                </h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  The season simulation is where a bucket earns the name. Check points per game,
                  efficiency, record in close games, and how far the playoffs run went. Then redraft
                  based on what the data said, not on what felt good during the draft.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== TOOL & GAME ANGLE ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              The Buildabucket Tool and Game
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                The construction itself happens in the{" "}
                <Link
                  href="/en/basketball-player-builder"
                  className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors"
                >
                  basketball player builder
                </Link>
                . It is the fastest way to buildabucket: draft skills, watch the attribute profile
                form, and get an instant archetype read — all in the browser, free, no sign-up.
              </p>
              <p>
                If you want the game-side view — how each draft round works, which legends to target,
                how the season sim grades your picks — the{" "}
                <Link
                  href="/en/build-a-bucket-nba-game"
                  className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors"
                >
                  Build a Bucket NBA Game guide
                </Link>{" "}
                walks through the mechanics round by round.
              </p>
            </div>

            {/* Internal Links */}
            <div className="mt-10 grid gap-3 md:grid-cols-3">
              <Link
                href="/en/basketball-player-builder"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="flex items-center gap-2 text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  <Wrench className="h-4 w-4 text-[#F2CA50]" /> Player Builder Tool
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link
                href="/en/build-a-bucket-nba-game"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="flex items-center gap-2 text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  <Gamepad2 className="h-4 w-4 text-[#F2CA50]" /> Bucket Game Guide
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link
                href="/en/build-a-bucket"
                className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
              >
                <span className="flex items-center gap-2 text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                  <BookOpen className="h-4 w-4 text-[#F2CA50]" /> Build a Bucket Strategy
                </span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== BUILDABUCKET VS BUILD A BUCKET ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Buildabucket vs Build a Bucket
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Both spellings aim at the same target — a reliable scorer — but they describe two
                different jobs. <strong className="text-white">Buildabucket</strong> is the construction
                angle: the tool, the draft, the attribute table, the game loop of building your own
                bucket player from nothing. That is what this page covers.
              </p>
              <p>
                <strong className="text-white">Build a bucket</strong> (with spaces) is the strategy
                angle: workload management, shot selection, creation, and clutch — how to make a
                scorer that holds up for all 82 games instead of one hot night. That deeper guide lives
                on the{" "}
                <Link
                  href="/en/build-a-bucket"
                  className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors"
                >
                  Build a Bucket strategy page
                </Link>
                . Use this page to build the player; use that page to build the right player.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== FAQ ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">
              Buildabucket FAQ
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

      {/* ==================== FINAL CTA ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Buildabucket Today
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              13 skill picks. 82 games. Your bucket, built by you.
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
