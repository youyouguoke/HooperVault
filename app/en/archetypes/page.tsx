import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildItemListSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Archetypes",
  description: "Explore every basketball archetype in HooperVault. Splash Legend, Floor General, Rim Protector, Two-Way Superstar and more.",
  alternates: {
    canonical: "/en/archetypes",
    languages: {
      en: "/en/archetypes",
      "zh-CN": "/zh-CN/archetypes",
      fr: "/fr/archetypes",
      de: "/de/archetypes", es: "/es/archetypes",
      "x-default": "/en/archetypes",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Archetypes",
    description: "Explore every basketball archetype in HooperVault. Splash Legend, Floor General, Rim Protector, Two-Way Superstar and more.",
    url: "/en/archetypes",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const ICONS = {
  "two-way-superstar": "🛡️",
  "legendary-slasher": "⚔️",
  "floor-general": "⚡",
  "splash-legend": "🎯",
  "rim-protector": "🧱",
  "versatile-wing": "⭐",
};

const TRADEOFFS = [
  {
    name: "Splash Legend",
    take: "Push Shooting and Mid-Range to the top, then add Speed and Clutch.",
    give: "Interior Defense and physical matchups stay weak — do not waste picks there.",
  },
  {
    name: "Floor General",
    take: "Max Passing and Ball Handle, supported by Speed and a little Clutch.",
    give: "Your own scoring volume drops; the build needs teammates to finish.",
  },
  {
    name: "Legendary Slasher",
    take: "Stack Finishing, Dunk and Speed, with just enough Ball Handle to create.",
    give: "Outside shooting is the weak spot; defenders can sag off you.",
  },
  {
    name: "Rim Protector",
    take: "Load Block, Interior Defense, Rebound and Strength.",
    give: "Speed and perimeter scoring suffer — you live in the paint.",
  },
  {
    name: "Two-Way Superstar",
    take: "Balance Shooting with Perimeter Defense, then add Finishing and Speed.",
    give: "Needs a high overall investment and is rarely the absolute best at one skill.",
  },
  {
    name: "Versatile Wing",
    take: "Keep every attribute above 80 so you can fill any role.",
    give: "No single elite skill, and the balanced spread requires a high overall.",
  },
];

const COUNTERS = [
  "Splash Legend punishes Rim Protector builds: a slow interior anchor cannot chase a shooter off screens, so the paint stays empty while the arc wins the possession.",
  "Rim Protector shuts down Legendary Slasher builds: every drive meets a block or a contested finish, turning rim pressure into turnovers and misses.",
  "Legendary Slasher attacks Splash Legend builds: a shooter with low perimeter defense and strength gets hunted on drives and in transition.",
  "Floor General breaks Two-Way Superstar builds: constant ball movement forces the defender to navigate screens and switches instead of locking onto one man.",
  "Two-Way Superstar and Versatile Wing are the counter to specialists: they give up a small edge everywhere instead of a big one anywhere, so no single matchup breaks them.",
];

const FAQS = [
  {
    q: "How is my archetype decided?",
    a: "You never pick an archetype directly. In the player builder you choose a position and draft 13 legendary skills — one per attribute — and the resulting attribute table determines whether you become a Splash Legend, Floor General, Legendary Slasher, Rim Protector, Two-Way Superstar or Versatile Wing.",
  },
  {
    q: "Which basketball archetype is the best?",
    a: "There is no single best archetype. Each one trades something away: Splash Legend gives up interior defense, Rim Protector gives up speed, and the balanced archetypes give up elite peaks. The best archetypes ranked for your playstyle depend on whether you value shooting, playmaking, finishing, defense or versatility — the ranked build guides go deeper on each.",
  },
  {
    q: "How do I switch archetypes?",
    a: "Adjust two or three skill picks toward the attributes the target archetype favors. For example, moving from Splash Legend toward Two-Way Superstar means upgrading your perimeter defense and finishing picks instead of stacking more shooting.",
  },
  {
    q: "Does position matter for archetypes?",
    a: "Yes. Your position applies small modifiers to every attribute, so the same 13 skills rate differently at point guard than at center. Match your position to the two attributes you plan to max, and the archetype build lands where you expect.",
  },
  {
    q: "Can I share the player I build?",
    a: "Yes. Once the archetype is confirmed and the season simulation runs, you get a shareable player legacy card with attributes, stats and results — build it, adjust attributes, skills and body, then share it.",
  },
];

export default function ArchetypesIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }, { name: "Archetypes", href: "/en/archetypes" }])} />
      <JsonLd data={buildItemListSchema(ARCHETYPES.map(a => ({ name: a.name, url: `/en/archetypes/${a.id}` })))} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Play Styles
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Archetypes
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Discover the identity your Hooper can become.
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ARCHETYPES.map((archetype) => (
              <Link
                key={archetype.id}
                href={`/en/archetypes/${archetype.id}`}
                className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"
              >
                <div className="text-3xl mb-3">{ICONS[archetype.id as keyof typeof ICONS] || "🏀"}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
                  {archetype.name}
                </h2>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{archetype.description}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-[#F2CA50]">
                  View Archetype <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          {/* Expanded guide: six sections in order */}
          <div className="max-w-3xl mx-auto mt-16 space-y-12">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                How Archetypes Take Effect in the Tool
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                An archetype is not a label you choose — it is the outcome of your build. In the player builder you pick a position, then draft 13 legendary skills, one for each attribute: shooting, mid-range, finishing, dunk, passing, ball handling, perimeter defense, interior defense, block, rebound, speed, strength and clutch. Each skill raises its attribute, and the finished attribute table decides which of the six basketball archetypes your player becomes.
              </p>
              <p className="text-[#A8A8B3] leading-relaxed">
                The flow is the same every time: pick an archetype direction, adjust attributes, skills and body (position and physique), then generate a shareable player. Because the archetype emerges from the numbers, two builders who follow the same priorities land on the same identity — which is exactly what the rest of this page lets you reproduce.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Attribute and Skill Trade-offs per Archetype
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-6">
                Every archetype is a trade. What you take with one hand, you give with the other — here is the full ledger for all six.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {TRADEOFFS.map((t) => (
                  <div key={t.name} className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">{t.name}</h3>
                    <p className="text-sm text-[#A8A8B3] leading-relaxed mb-2"><span className="text-[#F2CA50] font-semibold">Take:</span> {t.take}</p>
                    <p className="text-sm text-[#A8A8B3] leading-relaxed"><span className="text-[#FF5E07] font-semibold">Give:</span> {t.give}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                An Example Player You Can Reproduce in the Tool
              </h2>
              <div className="glass-card rounded-xl p-6 border-l-4 border-[#F2CA50]">
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Here is one complete archetype build to copy step by step — a Two-Way Superstar shooting guard:
                </p>
                <ol className="space-y-3 text-sm text-[#A8A8B3]">
                  <li><strong className="text-white">Position and body:</strong> pick SG. The guard modifiers boost speed, shooting and ball handling — exactly what this build leans on.</li>
                  <li><strong className="text-white">Core skills:</strong> take your best available shooting and mid-range skills, then pair them with an elite perimeter defense pick so you can guard the opponent's best wing.</li>
                  <li><strong className="text-white">Support skills:</strong> finishing and speed next, so closeouts and transition chances turn into points; a mid-tier passing pick keeps the offense honest.</li>
                  <li><strong className="text-white">Cheap fills:</strong> block, interior defense, rebound and strength take the lowest remaining picks — those points belong to the two-way core, not the paint.</li>
                  <li><strong className="text-white">Clutch:</strong> keep one solid clutch skill. Two-way builds win close playoff games, and clutch decides the last five minutes.</li>
                </ol>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Follow these priorities and the attribute table lands around Shooting 84, Perimeter Defense 88, Speed 84 and Finishing 78 — high enough that the tool confirms the Two-Way Superstar archetype. From there, generate the player and share the legacy card.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                How Archetypes Counter Each Other
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-6">
                Basketball archetypes work like a rock-paper-scissors ladder. Knowing the counters tells you both what to build and what your build will struggle against.
              </p>
              <ul className="space-y-3">
                {COUNTERS.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[#A8A8B3] leading-relaxed">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#F2CA50] mt-2 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Bring These Trade-offs Into the Tool
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Reading about trade-offs only goes so far. Open the player builder, pick the archetype direction you want, adjust attributes, skills and body, and watch the identity confirm itself — then simulate a season and share the player you made. Use the link below; it is the one way into the tool from this page.
              </p>
              <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">build a nba player</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/en/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">build a bucket nba game</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                FAQ
              </h2>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      {faq.q}
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
