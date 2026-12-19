import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildItemListSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { ARCHETYPES, ARCHETYPES_INDEX_GUIDE_ES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Arquetipos",
  description: "Descubre cada arquetipo de baloncesto en HooperVault. Leyenda Splash, General de Pista, Protector del Aro, Superestrella de los Dos Lados y más.",
  alternates: {
    canonical: "/es/archetypes",
    languages: {
      en: "/en/archetypes",
      "zh-CN": "/zh-CN/archetypes",
      fr: "/fr/archetypes",
      de: "/de/archetypes",
      es: "/es/archetypes",
      "x-default": "/en/archetypes",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Arquetipos",
    description: "Descubre cada arquetipo de baloncesto en HooperVault. Leyenda Splash, General de Pista, Protector del Aro, Superestrella de los Dos Lados y más.",
    url: "/es/archetypes",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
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

export default function ArchetypesIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }, { name: "Arquetipos", href: "/es/archetypes" }])} />
      <JsonLd data={buildItemListSchema(ARCHETYPES.map(a => ({ name: a.nameEs, url: `/es/archetypes/${a.id}` })))} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Estilos de juego
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Arquetipos
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Descubre la identidad que tu Hooper puede llegar a tener.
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
                href={`/es/archetypes/${archetype.id}`}
                className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"
              >
                <div className="text-3xl mb-3">{ICONS[archetype.id as keyof typeof ICONS] || "🏀"}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
                  {archetype.nameEs}
                </h2>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{archetype.descriptionEs}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-[#F2CA50]">
                  Ver arquetipo <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto space-y-12">
            {ARCHETYPES_INDEX_GUIDE_ES.map((section) => (
              <section key={section.title}>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="text-[#A8A8B3] leading-relaxed">{paragraph}</p>
                  ))}
                </div>
                {section.title === "Lleva estos intercambios a la herramienta" && (
                  <Link
                    href="/es/basketball-player-builder"
                    className="mt-6 flex items-center justify-between glass-card rounded-xl p-5 hover:bg-white/5 transition-all"
                  >
                    <span className="text-white font-medium hover:text-[#F2CA50] transition-colors">
                      组人工具：选位置、选13个传奇技能、属性表自动定型六种原型并生成可分享球员卡
                    </span>
                    <ChevronRight className="h-5 w-5 text-[#F2CA50] flex-shrink-0 ml-4" />
                  </Link>
                )}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
