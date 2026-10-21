import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "HooperVault Blog | Guías y estrategias para el Basketball Player Builder",
  description: "Guías de estrategia de Draft, análisis de Builds, desglose de Arquetipos y consejos de simulación de temporada para el basketball player builder HooperVault.",
  keywords: ["basketball player builder guide", "hoopervault guide", "NBA build strategy", "basketball simulator tips"],
  alternates: {
    canonical: "/es/blog",
    languages: { en: "/en/blog", "zh-CN": "/zh-CN/blog", fr: "/fr/blog", de: "/de/blog", es: "/es/blog", "x-default": "/en/blog" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "HooperVault Blog | Guías y estrategias para el Basketball Player Builder",
    description: "Guías de estrategia de Draft, análisis de Builds, desglose de Arquetipos y consejos de simulación de temporada para el basketball player builder HooperVault.",
    url: "/es/blog",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const POSTS = [
  {
    slug: "build-a-bucket-nba-game",
    category: "ESTRATEGIA DE DRAFT",
    title: "Build a Bucket NBA Game: cómo draftear un anotador que aguante 82 partidos",
    excerpt: "Perseguir el mejor rating de tiro no es suficiente. Un verdadero anotador necesita Shot Creation, Finishing y Clutch: así lo drafteas para sobrevivir una temporada completa.",
    readTime: "6 min",
  },
  {
    slug: "how-to-get-99-overall",
    category: "GUÍA DE NÚMEROS",
    title: "Cómo conseguir un Hooper con 99 Overall: el desglose completo de atributos",
    excerpt: "El camino al 99 Overall no consiste en elegir las Skills más valoradas. Tienes que entender cómo el sistema de atributos reparte los puntos entre 13 picks.",
    readTime: "8 min",
  },
  {
    slug: "classic-vs-blind-vs-chaos",
    category: "MODOS DE DRAFT",
    title: "Classic vs Blind vs Chaos: ¿qué modo de Draft deberías jugar?",
    excerpt: "Scouting completo, valores ocultos o tablero limitado. Cada modo cambia cómo evalúas las Skills y qué Arquetipos se vuelven viables.",
    readTime: "5 min",
  },
  {
    slug: "best-archetypes-ranked",
    category: "GUÍA DE ARQUETIPOS",
    title: "Ranking de los mejores Arquetipos: ¿qué identidad de jugador gana más?",
    excerpt: "Splash Legend, Floor General, Two-Way Superstar y más. Un vistazo basado en datos a los Arquetipos que producen los mejores récords de temporada.",
    readTime: "7 min",
  },
  {
    slug: "basketball-player-builder-achievements",
    category: "LOGROS",
    title: "Logros del Basketball Player Builder: desbloquea cada Badge",
    excerpt: "La guía completa de todos los logros desbloqueables en HooperVault. Qué activa cada Badge y cuáles merece la pena perseguir.",
    readTime: "5 min",
  },
];

export default function BlogEsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Blog", href: "/es/blog" },
      ])} />

      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Film Room</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">HooperVault Blog</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Guías de estrategia de Draft, análisis de Builds y consejos de simulación de temporada para el basketball player builder.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            {POSTS.map((post, i) => (
              <Link
                key={post.slug}
                href={`/es/blog/${post.slug}`}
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
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-4">Leer guía <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild href="/es/build/mode" variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2">Probar el Builder <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
