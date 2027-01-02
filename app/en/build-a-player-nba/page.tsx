import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Build a Player NBA — How to Create a NBA Player",
  description: "Build a player NBA-style in minutes: pick a position, set your body, allocate attributes, add badges, and verify your build with a full 82-game season. Free NBA player maker.",
  keywords: ["build a player nba", "build a nba player", "nba create a player", "nba player maker"],
  alternates: {
    canonical: "/en/build-a-player-nba",
    languages: {
      en: "/en/build-a-player-nba",
      "x-default": "/en/build-a-player-nba",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Build a Player NBA — How to Create a NBA Player",
    description: "Build a player NBA-style in minutes: position, body, attributes, badges, and a verified 82-game season. Free NBA player maker.",
    url: "/en/build-a-player-nba",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const howToSteps = [
  {
    name: "Pick a position",
    text: "Choose PG, SG, SF, PF, or C. The position applies small modifiers to every attribute, so match it to the two attributes you plan to max.",
  },
  {
    name: "Set your body",
    text: "Choose height and physique. Guards lean small and quick; centers lean tall and strong. Your body scales the physical attributes.",
  },
  {
    name: "Allocate attributes",
    text: "Push your two core attributes toward 90, keep three or four support attributes in the high 70s to 80s, and leave the rest as cheap fills.",
  },
  {
    name: "Add badges and style",
    text: "Confirm your archetype — Splash Legend, Floor General, Legendary Slasher, Rim Protector, Two-Way Superstar, or Versatile Wing — and let the badges follow from your elite attributes.",
  },
  {
    name: "Verify with a season",
    text: "Simulate an 82-game season. If the archetype confirms, the overall lands where the guide predicts, and the stat line matches your identity, the build is verified.",
  },
];

const faqs = [
  {
    question: "What does “build a player NBA” mean?",
    answer: "It means creating a custom NBA-style player: choose a position, set body and attributes, draft skills, confirm an archetype, and test the build in a season simulation. Build a NBA player, NBA create a player, and NBA player maker all describe the same process on this site.",
  },
  {
    question: "Is the NBA player maker free?",
    answer: "Yes. HooperVault's builder runs in your browser with no download, no sign-up, and no payment. You draft 13 legendary skills, simulate a full 82-game season, and get a shareable legacy card for free.",
  },
  {
    question: "How do I know my build actually works?",
    answer: "Verify it: the tool confirms your archetype from the attribute table, shows the overall rating, and the season sim produces wins, stats, and a playoff run. If the archetype matches what you planned and the overall is close to the guide's target, the build is real — not just on paper.",
  },
  {
    question: "Can I build a player like a real NBA star?",
    answer: "Yes. Every skill is inspired by a real basketball legend, so you can borrow traits from Curry, Jordan, Kobe, Shaq, Magic, Bird, Duncan, and Hakeem and combine them into one NBA-style profile.",
  },
];

export default function BuildAPlayerNbaPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Home", href: "/en" },
        { name: "Build a Player NBA", href: "/en/build-a-player-nba" },
      ])} />
      <JsonLd data={buildHowToSchema(
        "Build a Player NBA: Create a NBA Player Step by Step",
        "Pick a position, set your body, allocate attributes, add badges, and verify the build with an 82-game season simulation.",
        howToSteps,
      )} />
      <JsonLd data={buildFAQSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-12">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Free NBA Player Maker</p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Build a Player NBA
            </h1>
            <p className="text-lg text-[#A8A8B3] leading-relaxed mb-8">
              Want to build a player NBA-style? This guide walks you through every step — position, body, attribute allocation, badges, and verification — with a worked example player you can copy pick-for-pick into the free builder.
            </p>
            <Button asChild href="/en/build/mode" variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2">Start Building <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </div>

      {/* Direct answer */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
              How to Create a NBA Player: The Short Answer
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-4">
              To <strong className="text-white">build a player NBA-style</strong>, follow five steps: pick a position (PG, SG, SF, PF, or C), set your height and physique, allocate your attributes around one clear identity, add the badges and play style that match your elite attributes, and verify the build with a full 82-game season simulation. On HooperVault this whole loop takes about three minutes, it is free, and it needs no sign-up.
            </p>
            <p className="text-[#A8A8B3] leading-relaxed mb-8">
              When you build a NBA player here, you draft exactly 13 legendary skills — one per attribute, each inspired by a real basketball great — instead of dragging raw stat sliders. The draft decides your attribute table, and the attribute table decides your archetype. That is what makes this NBA create a player tool different from a generic NBA player maker.
            </p>

            {/* Worked example */}
            <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50] mb-8">
              <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Example Player You Can Verify</h3>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">One complete, reproducible build — copy these exact settings into the builder and you will land on the same result:</p>
              <ul className="space-y-1.5 text-sm text-[#A8A8B3] mb-5">
                <li>· <strong className="text-white">Position:</strong> SG (shooting guard)</li>
                <li>· <strong className="text-white">Body:</strong> 6'5", athletic physique</li>
                <li>· <strong className="text-white">Shooting 94</strong> — Stephen Curry '16 three-point shooting</li>
                <li>· <strong className="text-white">Mid-Range 86</strong> — Ray Allen '08 mid-range</li>
                <li>· <strong className="text-white">Perimeter Defense 82</strong> — Klay Thompson '15 perimeter defense</li>
                <li>· <strong className="text-white">Speed 80</strong> — Tony Parker '14 speed</li>
                <li>· <strong className="text-white">Clutch 81</strong> — Reggie Miller '05 clutch</li>
                <li>· <strong className="text-white">Passing 76, Handle 78</strong> — mid-tier creation picks</li>
                <li>· <strong className="text-white">Interior D 59, Block 58, Rebound 68, Strength 66</strong> — cheap fills; this player never lives in the paint</li>
              </ul>
              <p className="text-[#A8A8B3] leading-relaxed mb-3">
                <strong className="text-white">How to verify it:</strong> the attribute table confirms the Splash Legend archetype (Shooting 94, Mid-Range 86, Perimeter D 82, Clutch 81 all clear the elite threshold), the overall lands in the low 80s, and the season sim shows a high-volume three-point scorer leading the team in points with a winning record. If your screen matches these numbers, the build is reproduced exactly.
              </p>
              <p className="text-[#A8A8B3] leading-relaxed">
                The two holes are intentional: Interior D 59 and Block 58 are what the shooting identity traded away. Every pick reinforces the same identity — that is the core rule of any build a player NBA guide.
              </p>
            </div>

            {/* Steps */}
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
              Build a NBA Player in Five Steps
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 mb-8">
              {howToSteps.map((step, i) => (
                <div key={step.name} className="glass-card rounded-xl p-5">
                  <p className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]/40 mb-2">{String(i + 1).padStart(2, "0")}</p>
                  <p className="text-white font-semibold mb-1">{step.name}</p>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{step.text}</p>
                </div>
              ))}
              <div className="glass-card rounded-xl p-5">
                <p className="text-white font-semibold mb-1">Rule of thumb</p>
                <p className="text-sm text-[#A8A8B3] leading-relaxed">Never scatter picks. Two maxed attributes, three or four strong supports, and honest cheap fills beat a flat spread every time — consistency is what turns ratings into wins.</p>
              </div>
            </div>

            {/* Go deeper links */}
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
              Go Deeper on Your Build
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-6">
              Once you have the steps down, these guides take you further: the <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">basketball player builder</Link> is the full walkthrough of the tool itself, the <Link href="/en/archetypes" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">archetypes page</Link> explains all six identities and how they counter each other, and the <Link href="/en/builds" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">build guides library</Link> lists ready-made builds with recommended skills you can load as presets.
            </p>
            <div className="grid gap-3 md:grid-cols-3 mb-10">
              <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/archetypes" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">All Six Archetypes</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/builds" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Build Guides Library</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>

            <Button asChild href="/en/build/mode" variant="primary" size="lg">
              <span className="flex items-center gap-2">Build Your NBA Player Now <ArrowRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="bg-[#111317]/50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">FAQ</h2>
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
    </>
  );
}
