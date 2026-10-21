import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Blog HooperVault | Guides & Stratégies du Basketball Player Builder",
  description: "Guides de stratégie de draft, analyses de builds, décryptage des archétypes et conseils de simulation de saison pour le basketball player builder HooperVault.",
  keywords: ["guide basketball player builder", "guide hoopervault", "stratégie de build NBA", "conseils simulateur de basket"],
  alternates: {
    canonical: "/fr/blog",
    languages: { en: "/en/blog", "zh-CN": "/zh-CN/blog", fr: "/fr/blog", de: "/de/blog", es: "/es/blog", "x-default": "/en/blog" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Blog HooperVault | Guides & Stratégies du Basketball Player Builder",
    description: "Guides de stratégie de draft, analyses de builds, décryptage des archétypes et conseils de simulation de saison pour le basketball player builder HooperVault.",
    url: "/fr/blog",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const POSTS = [
  {
    slug: "build-a-bucket-nba-game",
    category: "STRATÉGIE DE DRAFT",
    title: "Build a Bucket NBA Game : Comment Drafter un Scoreur Qui Tient 82 Matchs",
    excerpt: "Viser la meilleure note de tir ne suffit pas. Un vrai scoreur a besoin de création de tir, de finition et de clutch — voici comment le drafter pour survivre à une saison complète.",
    readTime: "6 min",
  },
  {
    slug: "how-to-get-99-overall",
    category: "GUIDE DES CHIFFRES",
    title: "Comment Obtenir un Hooper 99 Overall — Détail Complet des Attributs",
    excerpt: "La route vers le 99 Overall ne consiste pas à choisir les skills les mieux notées. Il faut comprendre comment le système d'attributs répartit les points sur 13 picks.",
    readTime: "8 min",
  },
  {
    slug: "classic-vs-blind-vs-chaos",
    category: "MODES DE DRAFT",
    title: "Classic vs Blind vs Chaos : Quel Mode de Draft Choisir ?",
    excerpt: "Scouting complet, notes cachées ou plateau limité. Chaque mode change la façon d'évaluer les skills et les archétypes qui deviennent viables.",
    readTime: "5 min",
  },
  {
    slug: "best-archetypes-ranked",
    category: "GUIDE DES ARCHÉTYPES",
    title: "Classement des Meilleurs Archétypes : Quelle Identité de Joueur Gagne le Plus ?",
    excerpt: "Splash Legend, Floor General, Two-Way Superstar, et plus. Un regard appuyé par les données sur les archétypes qui produisent les meilleurs bilans de saison.",
    readTime: "7 min",
  },
  {
    slug: "basketball-player-builder-achievements",
    category: "SUCCÈS",
    title: "Succès du Basketball Player Builder : Débloquez Chaque Badge",
    excerpt: "Guide complet de tous les succès déblocables dans HooperVault. Ce qui déclenche chaque badge et ceux qui valent le coup de poursuivre.",
    readTime: "5 min",
  },
];

export default function BlogFrPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Blog", href: "/fr/blog" },
      ])} />

      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Film Room</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">Blog HooperVault</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Guides de stratégie de draft, analyses de builds et conseils de simulation de saison pour le basketball player builder.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            {POSTS.map((post, i) => (
              <Link
                key={post.slug}
                href={`/fr/blog/${post.slug}`}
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
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-4">Lire le guide <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild href="/fr/build/mode" variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2">Essayer le Builder <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
