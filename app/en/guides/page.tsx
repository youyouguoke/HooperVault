import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildHowToSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Vault Playbook — How to Build a Hooper",
  description: "Learn how to draft legendary skills, build your dream basketball player, simulate an 82-game season, and share your legacy. Complete HooperVault beginner guide.",
  keywords: ["hooper vault", "basketball player builder", "NBA build game", "basketball season simulator"],
  alternates: {
    canonical: "/en/guides",
    languages: { en: "/en/guides", "zh-CN": "/zh-CN/guides", fr: "/fr/guides", de: "/de/guides", es: "/es/guides", "x-default": "/en/guides" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Guides",
    description: "Learn how to draft legendary skills, build your dream basketball player, simulate an 82-game season, and share your legacy.",
    url: "/en/guides",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }, { name: "Guides", href: "/en/guides" }])} />
      <JsonLd data={buildHowToSchema(
        "How to Build Your Hooper in HooperVault",
        "Create your dream basketball player in 5 simple steps: draft skills, pick a mode, read your archetype, simulate the season, and share your legacy.",
        [
          { name: "Choose Legends", text: "Draft 13 legendary skills inspired by basketball greats across shooting, finishing, playmaking, defense, and mental attributes." },
          { name: "Pick a Mode", text: "Select Classic mode for full visibility of ratings, or Blind mode to draft by instinct alone. Both unlock the same archetypes." },
          { name: "Read the Archetype", text: "After 13 picks, receive your archetype identity such as Two-Way Superstar, Splash Legend, or Floor General. This determines your badges." },
          { name: "Simulate the Season", text: "Run an 82-game schedule against generated opponents. Win games, build streaks, and fight through four playoff rounds for the championship." },
          { name: "Share Your Legacy", text: "Get a permanent result page with your full legacy card including attributes, season stats, playoff journey, awards, and story. Share or download." },
        ]
      )} />
      <JsonLd data={buildFAQSchema([
        { question: "What is HooperVault?", answer: "HooperVault is a free basketball build simulator where you draft legendary skills inspired by real NBA greats, create a custom player, simulate an 82-game season, and share your unique legacy card." },
        { question: "Is HooperVault a basketball player builder?", answer: "Yes. HooperVault is a browser-based basketball player builder where you draft 13 legendary skills, choose an archetype, and test your build across a full 82-game simulated season. No download or sign-up required." },
        { question: "How many skills do I draft?", answer: "You draft 13 skills across five categories: Shooting, Finishing, Playmaking, Defense, and Mental. Each skill adds points to specific attributes and shapes your archetype." },
        { question: "How does the HooperVault draft work?", answer: "The draft has 13 rounds. Each round you pick one legendary skill from a pool of basketball greats. Your picks determine your attribute ratings, archetype, and badge eligibility. You can play in Classic, Blind, or Chaos mode." },
        { question: "What is the difference between Classic and Blind mode?", answer: "Classic mode shows you all attribute ratings as you draft, letting you optimize strategically. Blind mode hides ratings so you draft purely on skill names and basketball knowledge." },
        { question: "Which draft mode is best for beginners?", answer: "Classic mode is best for beginners because it shows all attribute ratings. You can learn how skills distribute points across attributes by watching the numbers change as you draft." },
        { question: "What is an archetype?", answer: "An archetype is your build identity determined by your 13 skill picks. Examples include Splash Legend (elite shooter), Floor General (playmaker), and Rim Protector (defensive anchor). Each archetype unlocks specific badges." },
        { question: "What are the archetypes in HooperVault?", answer: "HooperVault has 6 archetypes: Splash Legend (shooter), Floor General (playmaker), Two-Way Superstar (balanced), Legendary Slasher (finisher), Rim Protector (defender), and Versatile Wing (all-around). Your archetype is determined by your skill picks." },
        { question: "Can I share my build?", answer: "Yes! Every build gets a permanent shareable page with your full legacy card including attributes, season stats, playoff results, awards, and story. You can also download a card image for social media." },
        { question: "Is HooperVault free?", answer: "Yes, HooperVault is completely free to use. No sign-up required, no pay-to-win mechanics. Just draft, build, simulate, and share." },
        { question: "Is this an official NBA game?", answer: "No. HooperVault is an independent fan-made project and is not affiliated with, endorsed by, or connected to the NBA, NBPA, 2K, or any basketball organization. Player names and skill references are used for entertainment and informational purposes only." },
      ])} />
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:30%_70%] opacity-40"
          style={{ backgroundImage: "url('/images/guides-bg.jpg')" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111317]/40 via-[#111317]/60 to-[#111317]" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Learn the Vault</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">Guides</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Everything you need to know to draft smarter, build stronger, and simulate a legendary season.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-10">
            <GuideItem number="01" title="How the Draft Works" body={<>You get 13 picks. Each pick is one legendary skill that adds points to a specific attribute. The order and combination of skills determine your Hooper's final ratings, archetype, and story. Ready to try it? <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:underline">Build a NBA player</Link> right in your browser.</>} />
            <GuideItem number="02" title="Pick a Mode" body="Classic mode gives you a balanced draft with full visibility. Blind mode hides ratings, forcing you to trust names and instincts. Both modes unlock the same archetypes — the challenge is how you get there." />
            <GuideItem number="03" title="Read the Archetype" body="After 13 picks you receive an archetype like Two-Way Superstar, Splash Legend, or Floor General. This is your build identity and determines which badges you can unlock." />
            <GuideItem number="04" title="Simulate the Season" body="An 82-game schedule tests your build against generated opponents. Wins, rival matchups, and streaks all add to your Hooper's legend. Make the playoffs and battle through four rounds to win the championship." />
            <GuideItem number="05" title="Share Your Legacy" body="Every build gets a permanent result page with your full legacy card — attributes, season stats, playoff journey, awards, and story. Share the link or download a card image to post anywhere." />
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl text-white uppercase tracking-wide mb-3 text-center">How to Build a Hooper: The Complete Step-by-Step</h2>
            <p className="text-[#A8A8B3] text-center mb-10 max-w-2xl mx-auto">Want to build a hooper you can actually win with? Follow these seven steps in order — each one hands off directly to the in-site builder, so you can copy every example as you go.</p>
            <div className="grid gap-10">
              <GuideItem number="01" title="The Answer First: A Copyable 13-Pick Opening to Build a Hooper" body={<>If you just want to build a hooper that works, copy this opening: pick SG as your position, then take <strong className="text-white">Deep Range</strong>, <strong className="text-white">Clutch Shooter</strong>, <strong className="text-white">Off-Ball Gravity</strong>, <strong className="text-white">Fadeaway Artist</strong>, <strong className="text-white">Mamba Mentality</strong>, <strong className="text-white">Mamba Focus</strong>, <strong className="text-white">Court Vision</strong>, <strong className="text-white">No-Look Pass</strong>, <strong className="text-white">Basketball IQ</strong>, <strong className="text-white">Footwork Master</strong>, <strong className="text-white">Perimeter Lock</strong>, <strong className="text-white">Fundamental Defense</strong>, and <strong className="text-white">Rebound Machine</strong>. This 13-pick hooper build lands you as a Splash Legend with elite shooting, real clutch, and enough defense to survive 82 games. When this exact path isn't offered in a round, take the closest skill in the same category.</>} />
              <GuideItem number="02" title="Choose a Mode: Classic vs Blind When You Build Your Hooper" body={<>Before you build your hooper, pick a mode. Classic shows every attribute rating as you draft — pick it if this is your first build or you want to copy the 13-pick opening above exactly. Blind hides the numbers so you draft on skill names and basketball instinct alone — pick it once you already know how each skill maps to attributes and want a pure test of your eye. Both modes unlock the same six archetypes; only the information you see changes. New here? Start in Classic.</>} />
              <GuideItem number="03" title="How to Build a Hooper: Pairing the 13 Skills" body={<>Every hooper build is defined by how the 13 picks balance five skill pools: Shooting (Deep Range, Clutch Shooter), Finishing (Backboard Breaker, Footwork Master), Playmaking (Court Vision, No-Look Pass), Defense (Rim Protector, Fundamental Defense, Perimeter Lock, Rebound Machine), and Mental (Mamba Mentality, Mamba Focus, Basketball IQ, Fadeaway Artist). The rule of thumb: commit 7–9 picks to two adjacent categories that define your identity, and spend the remaining 4–6 on clutch, speed, and one defensive skill so the season sim doesn't expose you. Stacking all 13 into one category feels powerful but leaves holes a full 82-game schedule will punish.</>} />
              <GuideItem number="04" title="Read Your Archetype and Badges" body={<>After pick 13, your hooper is assigned one of six archetypes: Splash Legend (shooting + mid-range), Legendary Slasher (finishing + dunk + speed), Floor General (passing + handle), Rim Protector (block + interior defense + rebound), Two-Way Superstar (shooting + perimeter defense), or Versatile Wing (everything above 80). Your archetype is not chosen — it's computed from your picks, so shifting two or three picks between categories will usually flip you to a neighboring archetype. Each archetype unlocks its own badges, which amplify the same attributes in the season sim, so read the archetype card before you simulate.</>} />
              <GuideItem number="05" title="Simulate the 82-Game Season and Share Your Legend Card" body={<>Once your hooper build is locked in, run the 82-game season simulation. Watch three things: your per-game stat line, the win-loss record, and how your badges show up in clutch moments and playoff runs. A build that averages well but loses games usually needs one more defensive or clutch pick — adjust and re-sim. When you get a season you're proud of, the builder generates a permanent, shareable legend card with your attributes, season stats, playoff journey, and awards. Post the link or download the card image.</>} />
              <GuideItem number="06" title="Common Mistakes: A Self-Check List" body={<>Run this checklist before you commit to any hooper build: (1) Did you leave shooting or finishing below 70? One-dimensional builds lose in the sim. (2) Did you take more than 2 rare skills? Their bonuses are small — prefer epic and legendary options. (3) Did you forget a defensive skill entirely? You'll bleed points all season. (4) In Blind mode, are you picking by name recognition instead of attribute mapping? That's the classic Blind trap. (5) Did you check which archetype your 13 picks actually produce before simulating? If any answer is a problem, back out two rounds and re-pick — a small fix now beats a wasted 82-game run.</>} />
              <GuideItem number="07" title="Build Your Hooper Now: Hand Off to the Builder" body={<>You now know exactly how to build a hooper: copy the 13-pick opening, pick Classic for your first run, balance the five categories, read your archetype and badges, then simulate 82 games and share your legend card. Everything above happens inside the free in-site builder — no sign-up, no download. <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:underline font-semibold">Open the Hooper Builder and start your 13 picks →</Link></>} />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl text-white uppercase tracking-wide mb-3">Ready to Build a Hooper?</h2>
            <p className="text-[#A8A8B3] mb-8 max-w-2xl mx-auto">Open the in-site builder to draft your 13 legendary skills, choose Classic or Blind mode, read your archetype, simulate an 82-game season, and generate a shareable legend card.</p>
            <Button asChild href="/en/basketball-player-builder" variant="primary" size="xl">Start Your Hooper Build</Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6 text-center">Explore More</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <ExploreCard href="/en/builds" title="Build Guides" body="20 optimized builds with skills and attribute targets." />
              <ExploreCard href="/en/archetypes" title="Archetypes" body="Discover every play style your Hooper can become." />
              <ExploreCard href="/en/legends" title="Legend Skills" body="Browse legendary skills by category and inspiration." />
              <ExploreCard href="/en/basketball-player-builder" title="Basketball Player Builder" body="Create your custom player with the free browser-based builder." />
              <ExploreCard href="/en/blog" title="Strategy Blog" body="Draft strategy guides, build breakdowns, and season tips." />
              <ExploreCard href="/en/blog/build-a-bucket-nba-game" title="Build a Bucket" body="How to draft a scorer that lasts 82 games." />
              <ExploreCard href="/en/nba-draft-simulator" title="NBA Draft Simulator" body="Simulate one season's draft order and career arcs." />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ExploreCard({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all block">
      <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{title}</h3>
      <p className="text-sm text-[#A8A8B3] mb-4">{body}</p>
      <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50]">View <ChevronRight className="h-4 w-4" /></span>
    </Link>
  );
}

function GuideItem({ number, title, body }: { number: string; title: string; body: React.ReactNode }) {
  return (
    <div className="glass-card rounded-xl p-6 md:p-8">
      <div className="flex items-start gap-5">
        <span className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">{number}</span>
        <div>
          <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-2">{title}</h2>
          <p className="text-[#A8A8B3] leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
}
