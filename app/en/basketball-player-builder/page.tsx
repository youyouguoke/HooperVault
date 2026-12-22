import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { HomeBuilderTool } from "@/components/home/HomeBuilderTool";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { BUILDS, ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Build a NBA Player | Free Basketball Player Builder",
  description: "Build a NBA player right here in your browser: draft 13 legendary skills, pick an archetype, and simulate a full 82-game season. No download, no sign-up.",
  keywords: ["basketball player builder", "create a basketball player", "custom basketball player", "NBA player builder", "basketball season simulator", "player builder game"],
  alternates: {
    canonical: "/en/basketball-player-builder",
    languages: { en: "/en/basketball-player-builder", "zh-CN": "/zh-CN/basketball-player-builder", fr: "/fr/basketball-player-builder", de: "/de/basketball-player-builder", es: "/es/basketball-player-builder", "x-default": "/en/basketball-player-builder" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Build a NBA Player | Free Basketball Player Builder",
    description: "Build a NBA player right in your browser: draft 13 legendary skills, pick an archetype, and simulate an 82-game season.",
    url: "/en/basketball-player-builder",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const faqs = [
  { question: "What is a basketball player builder?", answer: "A basketball player builder is an online tool where you create a custom basketball player by choosing skills, attributes, and play styles. In HooperVault, you draft 13 legendary skills inspired by NBA greats to build your unique player profile." },
  { question: "How does the HooperVault basketball player builder work?", answer: "You pick 13 skills across five categories: shooting, finishing, playmaking, defense, and mental. Each skill adds points to specific attributes. Your final combination determines your archetype, badges, and how your player performs in the 82-game season simulation." },
  { question: "Can I create a basketball player for free?", answer: "Yes, HooperVault is completely free to use. No sign-up required. You can draft skills, build your player, simulate a full 82-game season, and share your legacy card without paying anything." },
  { question: "What is the best basketball player builder online?", answer: "HooperVault is one of the few free browser-based basketball player builders with a full 82-game season simulator. Unlike other tools that just let you allocate stat points, HooperVault adds strategic depth through its legendary skill draft system and archetype discovery." },
  { question: "Is this an official NBA player builder?", answer: "No. HooperVault is an independent fan-made project and is not affiliated with, endorsed by, or connected to the NBA, NBPA, 2K, or any basketball organization. Player names and skill references are used for entertainment and informational purposes only." },
  { question: "What archetypes can I build?", answer: "HooperVault has 6 archetypes: Splash Legend (elite shooter), Floor General (playmaker), Two-Way Superstar (balanced), Legendary Slasher (finisher), Rim Protector (defensive anchor), and Versatile Wing (all-around). Your archetype is determined by your 13 skill picks." },
  { question: "Can I build an NBA-style player?", answer: "Yes. Each skill in HooperVault is inspired by a real basketball legend. You can create a player that borrows traits from Jordan, Curry, Kobe, Shaq, Magic, Bird, Duncan, and Hakeem. The combination of 13 skills creates a unique NBA-style player profile." },
  { question: "Is there a basketball player builder game?", answer: "HooperVault is a free browser-based basketball player builder game. You draft skills, build your player, simulate an 82-game season, and share your legacy card. Unlike stat-point allocators, HooperVault uses a strategic draft system inspired by real NBA legends." },
];

const howToSteps = [
  { name: "Draft 13 Skills", text: "Pick legendary skills from basketball greats across shooting, finishing, playmaking, defense, and mental categories." },
  { name: "Choose Your Mode", text: "Classic mode shows all ratings for strategic optimization. Blind mode hides ratings for a pure basketball knowledge challenge." },
  { name: "Discover Your Archetype", text: "Your 13 picks determine your archetype identity: Splash Legend, Floor General, Two-Way Superstar, Legendary Slasher, Rim Protector, or Versatile Wing." },
  { name: "Simulate 82 Games", text: "Run a full season against generated opponents. Track wins, stats, rival matchups, and fight through four playoff rounds." },
  { name: "Share Your Legacy", text: "Get a permanent result page with your full legacy card including attributes, season stats, playoff journey, and awards." },
];

export default function BasketballPlayerBuilderPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Home", href: "/en" },
        { name: "Basketball Player Builder", href: "/en/basketball-player-builder" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Build a NBA Player — Free Basketball Player Builder",
        description: "Build a NBA player by drafting legendary skills, choosing an archetype, and testing across a full 82-game season.",
        url: "/en/basketball-player-builder",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Free Browser Tool</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Build a NBA Player
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-8">
              Create your custom basketball player by drafting legendary skills, choosing an archetype, and testing your build across a full 82-game simulated season. No download, no sign-up.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild href="/en/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">Start Building <ChevronRight className="h-5 w-5" /></span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">How It Works <ArrowRight className="h-5 w-5" /></span>
              </Button>
            </div>
            <div className="mt-10 text-left">
              <HomeBuilderTool />
            </div>
            <p className="mt-4 text-sm text-[#A8A8B3]">This is the live player builder — draft skills, see your archetype, and simulate a career right here. For the full 82-game season experience with modes and legacy cards, <Link href="/en/build/mode" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">open the complete builder</Link>.</p>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-[#A8A8B3]">
              <span>13 Skill Picks</span>
              <span>·</span>
              <span>6 Archetypes</span>
              <span>·</span>
              <span>82-Game Season</span>
              <span>·</span>
              <span>Free to Play</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Direct Answer: build a nba player */}
      <Section id="build-a-nba-player-answer">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">Build a NBA Player: The Direct Answer</h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-4">
              <strong className="text-white">Build a NBA player</strong> means choosing a position (PG, SG, SF, PF, or C), drafting exactly 13 legendary skills — one per attribute across shooting, finishing, playmaking, defense, and mental — and letting that combination set your attribute table, your archetype, and how your player performs across a full 82-game season simulation. On HooperVault it takes about two minutes, it is free, and it needs no sign-up.
            </p>
            <p className="text-[#A8A8B3] leading-relaxed mb-8">
              The short version: pick a position first, then draft 13 skills that all reinforce one identity. The archetype is never chosen directly — it is read off your top attributes once the draft is complete.
            </p>

            <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50] mb-8">
              <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Worked Example: Build a NBA Player at SG, Splash Legend</h3>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">One complete, reproducible build you can copy pick-for-pick into the builder at the top of this page:</p>
              <p className="text-sm text-[#A8A8B3] mb-3"><strong className="text-white">Position:</strong> SG (shooting guard)</p>
              <ul className="space-y-1.5 text-sm text-[#A8A8B3] mb-5">
                <li>· <strong className="text-white">Shooting 94</strong> — Stephen Curry 16 three-point shooting</li>
                <li>· <strong className="text-white">Mid-Range 86</strong> — Ray Allen 08 mid-range</li>
                <li>· <strong className="text-white">Finishing 71</strong> — Tony Parker 14 finishing</li>
                <li>· <strong className="text-white">Dunk 64</strong> — Dennis Rodman 96 dunk (cheap tier; this player never attacks the rim)</li>
                <li>· <strong className="text-white">Passing 76</strong> — Scottie Pippen 00 passing</li>
                <li>· <strong className="text-white">Handle 78</strong> — Stephen Curry 16 ball handling</li>
                <li>· <strong className="text-white">Perimeter D 82</strong> — Klay Thompson 15 perimeter defense</li>
                <li>· <strong className="text-white">Interior D 59</strong> — Rasheed Wallace 00 interior defense</li>
                <li>· <strong className="text-white">Block 58</strong> — Zydrunas Ilgauskas 09 block</li>
                <li>· <strong className="text-white">Rebound 68</strong> — Dirk Nowitzki 07 rebound</li>
                <li>· <strong className="text-white">Speed 80</strong> — Tony Parker 14 speed</li>
                <li>· <strong className="text-white">Strength 66</strong> — Shane Battier 08 strength</li>
                <li>· <strong className="text-white">Clutch 81</strong> — Reggie Miller 05 clutch</li>
              </ul>
              <p className="text-[#A8A8B3] leading-relaxed mb-3">
                <strong className="text-white">Resulting archetype:</strong> Splash Legend. Shooting (94), Mid-Range (86), Perimeter D (82), and Clutch (81) all clear the 80 strength threshold, so the result page lists them as elite tools, while Interior D (59) and Block (58) fall below 60 and show up as the two exploitable holes — exactly how the builder reads any attribute table.
              </p>
              <p className="text-[#A8A8B3] leading-relaxed">
                <strong className="text-white">Season outcome:</strong> an overall in the low 80s, a Splash Legend who leads the team in scoring with high-volume three-point shooting, a winning record across the 82-game schedule, and a playoff run that ends where the profile predicts: close games stay winnable thanks to Clutch 81, but a rim-protector opponent attacks Interior D 59 and Block 58. That trade is intentional — every skill here reinforces the same shooting identity.
              </p>
            </div>

            <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">Build Your Own NBA Player in the Tool</h3>
            <p className="text-[#A8A8B3] leading-relaxed mb-6">Every number above comes from the same rules the live builder applies to your draft: the same 13 attributes, the same strength and weakness thresholds, and the same archetype readout. Open the builder at the top of this page or jump into the full experience below, draft your 13 skills, and simulate the season to see your own outcome.</p>
            <Button asChild href="/en/build/mode" variant="primary" size="lg">
              <span className="flex items-center gap-2">Build Your NBA Player <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Build a Player: Expanded Guide */}
      <Section id="build-a-player-guide">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Build an NBA Player: The Complete Walkthrough</h2>

            <div className="space-y-10">
              {/* 1. Four steps */}
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">Four Steps to Build a NBA Player</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-card rounded-xl p-5">
                    <p className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]/40 mb-2">01</p>
                    <p className="text-white font-semibold mb-1">Pick a position</p>
                    <p className="text-sm text-[#A8A8B3] leading-relaxed">Choose PG, SG, SF, PF, or C. The position applies small modifiers to every attribute, so decide your role before drafting skills.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <p className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]/40 mb-2">02</p>
                    <p className="text-white font-semibold mb-1">Draft 13 legendary skills</p>
                    <p className="text-sm text-[#A8A8B3] leading-relaxed">One skill per attribute, each inspired by a real NBA legend. Elite picks add bigger bonuses but appear in the draft with trade-offs.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <p className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]/40 mb-2">03</p>
                    <p className="text-white font-semibold mb-1">Confirm your archetype</p>
                    <p className="text-sm text-[#A8A8B3] leading-relaxed">Your top attributes decide whether you make a Splash Legend, Floor General, Legendary Slasher, Rim Protector, Two-Way Superstar, or Versatile Wing.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <p className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]/40 mb-2">04</p>
                    <p className="text-white font-semibold mb-1">Simulate and review</p>
                    <p className="text-sm text-[#A8A8B3] leading-relaxed">Run the 82-game season plus playoffs, then study the legacy card: wins, stats, awards, and which attributes actually drove results.</p>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">That is the whole loop. Anyone can build an NBA player in about two minutes — the depth comes from how the 13 picks interact.</p>
              </div>

              {/* 2. Worked example */}
              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Example: A Shooting Guard From Archetype to Finished Ratings</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Here is a full walk-through if you want to create an NBA player at SG with a Splash Legend identity:</p>
                <ol className="space-y-3 text-sm text-[#A8A8B3]">
                  <li><strong className="text-white">Start from the archetype:</strong> Splash Legend means shooting and mid-range first. Target 3PT in the 90s, Mid in the 80s.</li>
                  <li><strong className="text-white">Core picks:</strong> Stephen Curry 16 three-point shooting, Ray Allen 08 mid-range, and Klay Thompson 15 perimeter defense so you are not a defensive liability.</li>
                  <li><strong className="text-white">Support picks:</strong> Tony Parker 14 speed, Chris Paul-style passing, and a clutch pick such as Reggie Miller 05 to close tight games.</li>
                  <li><strong className="text-white">Fill the rest:</strong> cheap but consistent finishing, rebound, block, and strength picks — do not scatter points into dunk if you never attack the rim.</li>
                  <li><strong className="text-white">Finished attribute table:</strong> roughly 3PT 94, MID 86, PDEF 82, SPD 80, CLU 78, PAS 76, with the remaining attributes in the low-to-mid 70s. Overall lands around 80–84 with the archetype locked in.</li>
                </ol>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">Copy these priorities into the tool at the top of this page and you will land on the same archetype.</p>
              </div>

              {/* 3. Before and after */}
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">Before and After You Make a NBA Player</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-card rounded-xl p-5">
                    <p className="text-white font-semibold mb-2">Before: the blank slate</p>
                    <ul className="space-y-1 text-sm text-[#A8A8B3]">
                      <li>· 13 empty skill slots</li>
                      <li>· Flat baseline ratings across every attribute</li>
                      <li>· No archetype, no identity</li>
                      <li>· No season history or legacy card</li>
                    </ul>
                  </div>
                  <div className="glass-card rounded-xl p-5 border border-[#F2CA50]/30">
                    <p className="text-[#F2CA50] font-semibold mb-2">After: your finished player</p>
                    <ul className="space-y-1 text-sm text-[#A8A8B3]">
                      <li>· 13 legendary skills drafted</li>
                      <li>· A real attribute table with strengths and weaknesses</li>
                      <li>· A confirmed archetype (for example Splash Legend)</li>
                      <li>· An 82-game record, playoff run, awards, and a shareable legacy card</li>
                    </ul>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">The jump from "before" to "after" is entirely your 13 picks. Every skill either reinforces your identity or dilutes it — that is the whole strategy of the player builder.</p>
              </div>

              {/* 3.5 Position vs attributes */}
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">Position and Attributes: The Trade-offs</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Your position applies small modifiers to every attribute, so the same 13 picks rate differently depending on where you play. When you create NBA player builds, keep these trade-offs in mind:</p>
                <ul className="space-y-2 text-sm text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">PG / SG:</strong> speed, shooting, and ball handle get the biggest boost; block and interior defense lose value. If you make a basketball player at guard, do not spend elite picks on interior skills.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">SF:</strong> the most balanced modifiers — a good home for Versatile Wing and Two-Way Superstar builds where no single attribute defines you.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">PF / C:</strong> strength, rebound, block, and interior defense scale up; three-point shooting scales down. A Splash Legend built at center wastes part of the shooting bonus.</span></li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">Rule of thumb: match your position to the two attributes you plan to max. If your top skills disagree with your position modifiers, either switch position or swap the outlier picks — internal consistency beats raw ratings every time.</p>
              </div>

              {/* 4. FAQ */}
              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">Build, Make, or Create — Common Questions</h3>
                <div className="space-y-4">
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Is "build an NBA player" different from "make" or "create" one?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">No. Build an NBA player, make an NBA player, and create an NBA player all describe the same process here: pick a position, draft 13 skills, confirm your archetype, and simulate a season. Use whichever phrase you prefer — the tool works the same way.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      How do I save the player I built?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">When you build a NBA player in the full builder, the result page is a permanent URL you can bookmark or share. The quick tool on this page shows an instant summary — use the share button to copy your result, then open the full builder when you want a saved legacy card.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      How do I start over and build another player?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Hit the reset button in the builder at the top of this page and all 13 skill slots clear instantly, so you can redraft from a blank slate. Your previous result stays shareable until you simulate a new career — save or share it first, then reset and try a different position or archetype.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Can I make your own NBA player without any basketball knowledge?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Yes. The skill names tell you what each pick does, and the auto-fill button drafts a complete player for you. Start there, read the resulting archetype, and swap a few skills to see how the identity shifts.</p>
                    </div>
                  </details>
                </div>
              </div>

              {/* 5. Back to the tool */}
              <div className="glass-card rounded-xl p-6 md:p-8 text-center">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Back to the Tool: Build Another One</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">One player is never enough. Scroll back to the builder at the top of this page, hit reset, and try a different archetype — a Rim Protector center plays nothing like the Splash Legend you just made. Or jump into the full builder for the complete season experience.</p>
                <Button asChild href="/en/build/mode" variant="primary" size="lg">
                  <span className="flex items-center gap-2">Open the Full Builder <ChevronRight className="h-5 w-5" /></span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Builder Deep Dive */}
      <Section id="builder-guide">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">How to Build a NBA Player, Step by Step</h2>
            <div className="space-y-8">
              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Step-by-Step: From Blank Slate to Legacy Card</h3>
                <ol className="space-y-3 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Pick a position.</strong> PG, SG, SF, PF, or C. Your position applies small modifiers to each attribute, so the same 13 skills rate differently at point guard than at center.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Draft 13 legendary skills.</strong> One pick per attribute: shooting, mid-range, finishing, dunk, passing, ball handling, perimeter defense, interior defense, block, rebound, speed, strength, and clutch. Each pick adds a bonus to that attribute.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Watch your archetype emerge.</strong> Your top attributes determine whether you become a Splash Legend, Floor General, Legendary Slasher, Rim Protector, Two-Way Superstar, or Versatile Wing. Browse the full list on the <Link href="/en/archetypes" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">archetypes page</Link>.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Simulate the season.</strong> Run an 82-game schedule plus four playoff rounds. Wins, stats, awards, and your final legacy card all come from this simulation.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Chase badges.</strong> Championships, Overall milestones, and mode challenges unlock achievements. See what triggers each badge in the <Link href="/en/blog/basketball-player-builder-achievements" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">player builder achievements guide</Link>.</span></li>
                </ol>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Skill and Archetype Combinations That Work</h3>
                <ul className="space-y-2 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Splash Legend:</strong> stack elite shooting and mid-range skills, then add perimeter defense to push toward Two-Way Superstar territory.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Floor General:</strong> pair top-tier passing and ball handling with speed. Scoring picks can be cheaper because your creation skills carry the offense.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Legendary Slasher:</strong> finishing, dunk, and speed picks reinforce each other. Add clutch to close tight games.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Rim Protector:</strong> block, rebound, interior defense, and strength form one defensive core. Every pick should support the same identity.</span></li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">Explore each identity in detail on the <Link href="/en/archetypes" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">archetypes overview</Link>.</p>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Worked Example: A Two-Way Sharpshooter</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Here is one complete build that consistently lands in the high 80s Overall:</p>
                <ul className="space-y-2 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Position:</strong> SG</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Core picks:</strong> Klay Thompson 15-16 three-point shooting and perimeter defense, Ray Allen 08 mid-range, Stephen Curry 16 ball handling.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Support picks:</strong> Scottie Pippen 96 passing, Kawhi Leonard 14 rebound and mid-range, Dennis Rodman 96 strength, Tony Parker 14 clutch.</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Result:</strong> shooting and perimeter defense at the top of the attribute table locks in the Two-Way Superstar archetype, with enough scoring to win close playoff games.</span></li>
                </ul>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">Build a NBA Player: Quick Answers</h3>
                <div className="space-y-4">
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      How do I build NBA player builds on this page?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Click Start Building, pick a position, and draft 13 legendary skills across all attributes. Your picks set your ratings, reveal your archetype, and power the 82-game season simulation. It is free and requires no sign-up.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Can I make your own NBA player without an account?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Yes. You can make your own NBA-style player entirely in the browser: no download, no account, no payment. Draft your skills, simulate the season, and share the legacy card when you are done.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      What happens after I create an NBA player?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Once you create an NBA-style player, the simulator runs a full 82-game season and playoffs. You get a result page with your attributes, season stats, playoff run, awards, and unlockable badges from the <Link href="/en/blog/basketball-player-builder-achievements" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">achievements system</Link>.</p>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* How It Works */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">How the Player Builder Works</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Five steps from blank slate to legacy card. Each decision shapes your player identity.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div key={step.name} className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors">
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">{step.name}</h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Archetypes */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Choose a Player Identity</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Your skill picks determine your archetype. Each one plays differently in the season simulation.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {ARCHETYPES.map((a) => (
              <Link key={a.id} href={`/en/archetypes/${a.id}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{a.name}</h3>
                <p className="text-sm text-[#A8A8B3] line-clamp-2">{a.description}</p>
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">View Archetype <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Builds */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Popular Player Builds</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Optimized builds with attribute targets and recommended skills. Start from a proven template or create your own.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {BUILDS.slice(0, 6).map((build) => (
              <Link key={build.slug} href={`/en/builds/${build.slug}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">{build.title}</h3>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">{build.potentialOvr}+</span>
                </div>
                <p className="text-sm text-[#A8A8B3]">{build.archetype} · {build.position}</p>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{build.description}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild href="/en/builds" variant="outline" size="lg">
              <span className="flex items-center gap-2">View All Builds <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Strategy Tips */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Player Builder Strategy</h2>

            <div className="space-y-8">
              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Start with a Player Identity</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Before drafting, decide what kind of player you want to build. A perimeter scorer needs different skills than a defensive anchor. Having a clear identity prevents scattered picks that do not reinforce each other.</p>
                <p className="text-[#A8A8B3] leading-relaxed">There is no single best build in HooperVault. The best build is one where every skill reinforces the same play style. A 75 Overall build with internal consistency will outperform an 85 Overall build with contradictory skills.</p>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Read Attributes as Groups</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Do not look at individual attributes in isolation. Read them as functional groups that work together:</p>
                <ul className="space-y-2 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Scoring:</strong> 3PT, Mid-Range, Finishing, Dunk</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Creation:</strong> Ball Handle, Passing</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Defense:</strong> Perimeter Defense, Interior Defense, Block, Rebound</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Physical:</strong> Speed, Strength</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Mental:</strong> Clutch</span></li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Review Before Redrafting</h3>
                <p className="text-[#A8A8B3] leading-relaxed">After each season, study the result page. Look at which attributes correlated with wins and which correlated with losses. If your perimeter scoring was high but you still lost close games, your Clutch attribute may be too low. Use the data to adjust your next draft, not just your gut feeling.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Frequently Asked Questions</h2>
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

      {/* Related */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4 text-center">Related Pages</h2>
            <div className="grid gap-3 md:grid-cols-3">
              <Link href="/en/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">build a bucket nba game</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Draft Guide</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">Ready to Build Your Player?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">13 skill picks. 6 archetypes. 82 games. One legacy card.</p>
            <Button asChild href="/en/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">Start Building Now <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
