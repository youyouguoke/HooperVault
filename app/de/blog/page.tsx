import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "HooperVault Blog | Guides & Strategien für den Basketball Player Builder",
  description: "Draft-Strategie-Guides, Build-Analysen, Archetype-Entschlüsselungen und Saison-Simulations-Tipps für den Basketball Player Builder HooperVault.",
  keywords: ["basketball player builder guide", "hoopervault guide", "NBA build strategie", "basketball simulator tipps"],
  alternates: {
    canonical: "/de/blog",
    languages: { en: "/en/blog", "zh-CN": "/zh-CN/blog", fr: "/fr/blog", de: "/de/blog", es: "/es/blog", "x-default": "/en/blog" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "HooperVault Blog | Guides & Strategien für den Basketball Player Builder",
    description: "Draft-Strategie-Guides, Build-Analysen, Archetype-Entschlüsselungen und Saison-Simulations-Tipps für den Basketball Player Builder HooperVault.",
    url: "/de/blog",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const POSTS = [
  {
    slug: "build-a-bucket-nba-game",
    category: "DRAFT-STRATEGIE",
    title: "Build a Bucket NBA Game: So draftest du einen Scorer, der 82 Spiele durchhält",
    excerpt: "Das beste Wurfrating zu jagen reicht nicht. Ein echter Scorer braucht Shot Creation, Finishing und Clutch — so draftest du ihn, um eine komplette Saison zu überstehen.",
    readTime: "6 Min.",
  },
  {
    slug: "how-to-get-99-overall",
    category: "ZAHLEN-GUIDE",
    title: "So bekommst du einen Hooper mit 99 Overall — die komplette Attributs-Aufschlüsselung",
    excerpt: "Der Weg zum 99 Overall besteht nicht darin, die am höchsten bewerteten Skills zu wählen. Du musst verstehen, wie das Attributssystem die Punkte auf 13 Picks verteilt.",
    readTime: "8 Min.",
  },
  {
    slug: "classic-vs-blind-vs-chaos",
    category: "DRAFT-MODI",
    title: "Classic vs Blind vs Chaos: Welchen Draft-Modus solltest du wählen?",
    excerpt: "Vollständiges Scouting, versteckte Werte oder begrenztes Board. Jeder Modus verändert, wie du Skills bewertest und welche Archetypen machbar werden.",
    readTime: "5 Min.",
  },
  {
    slug: "best-archetypes-ranked",
    category: "ARCHETYPE-GUIDE",
    title: "Ranking der besten Archetypen: Welche Spieler-Identität gewinnt am meisten?",
    excerpt: "Splash Legend, Floor General, Two-Way Superstar und mehr. Ein datengestützter Blick auf die Archetypen, die die besten Saisonbilanzen liefern.",
    readTime: "7 Min.",
  },
  {
    slug: "basketball-player-builder-achievements",
    category: "ERFOLGE",
    title: "Erfolge im Basketball Player Builder: Schalte jedes Badge frei",
    excerpt: "Der komplette Guide zu allen freischaltbaren Erfolgen in HooperVault. Was jedes Badge auslöst und welche es wert sind, verfolgt zu werden.",
    readTime: "5 Min.",
  },
];

export default function BlogDePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Blog", href: "/de/blog" },
      ])} />

      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Film Room</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">HooperVault Blog</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Draft-Strategie-Guides, Build-Analysen und Saison-Simulations-Tipps für den Basketball Player Builder.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            {POSTS.map((post, i) => (
              <Link
                key={post.slug}
                href={`/de/blog/${post.slug}`}
                className="group glass-card rounded-2xl p-6 md:p-8 hover:bg-white/5 transition-all block"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)]">{post.category}</span>
                  <span className="text-xs text-[#A8A8B3]">{post.readTime}</span>
                </div>
                <h2 className="font-[family-name:var(--font-anton)] text-xl md:text-2xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-3">
                  {post.title}
                </h2>
                <p className="text-[#A8A8B3] leading-relaxed">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-4">Guide lesen <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild href="/de/build/mode" variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2">Builder ausprobieren <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
