import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildItemListSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BUILDS } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Guías de Builds",
  description: "Explora los mejores builds de jugadores de baloncesto para HooperVault. Builds de tiradores, defensores, slashers, organizadores y superestrellas completas con habilidades recomendadas.",
  alternates: {
    canonical: "/es/builds",
    languages: {
      en: "/en/builds",
      "zh-CN": "/zh-CN/builds",
      fr: "/fr/builds",
      de: "/de/builds",
      es: "/es/builds",
      "x-default": "/en/builds",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Guías de Builds",
    description: "Explora los mejores builds de jugadores de baloncesto para HooperVault. Builds de tiradores, defensores, slashers, organizadores y superestrellas completas.",
    url: "/es/builds",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

export default function BuildGuidesIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }, { name: "Guías de Builds", href: "/es/builds" }])} />
      <JsonLd data={buildItemListSchema(BUILDS.map(b => ({ name: b.titleEs, url: `/es/builds/${b.slug}` })))} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Biblioteca de Builds
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Guías de Builds
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Encuentra los mejores builds de jugadores de baloncesto, desde francotiradores hasta monstruos defensivos.
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BUILDS.slice(0, 15).map((build) => (
              <Link
                key={build.slug}
                href={`/es/builds/${build.slug}`}
                className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
                      {build.titleEs}
                    </h2>
                    <p className="text-sm text-[#A8A8B3] mt-1">{build.archetypeEs} · {build.positionEs}</p>
                  </div>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F2CA50]">{build.potentialOvr}+</span>
                </div>
                <p className="text-sm text-[#A8A8B3] line-clamp-2">{build.descriptionEs}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-[#F2CA50]">
                  Ver build <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-2 max-w-2xl mx-auto">
            <Link href="/es/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/es/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Cómo conseguir 99 de valoración general</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
          <div className="mt-6 text-center">
            <Button asChild href="/es/build/mode" variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2">Empezar a construir <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
