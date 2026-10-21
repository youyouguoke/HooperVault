import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildHowToSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Guía del Vault — Cómo construir tu Hooper",
  description: "Aprende a draftear habilidades legendarias, crear al jugador de baloncesto de tus sueños, simular una temporada de 82 partidos y compartir tu legado. La guía completa para empezar en HooperVault.",
  keywords: ["hoopervault", "crear jugador baloncesto", "juego nba build", "simulador temporada baloncesto"],
  alternates: {
    canonical: "/es/guides",
    languages: { en: "/en/guides", "zh-CN": "/zh-CN/guides", fr: "/fr/guides", de: "/de/guides", es: "/es/guides", "x-default": "/en/guides" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Guías",
    description: "Aprende a draftear habilidades legendarias, crear al jugador de baloncesto de tus sueños, simular una temporada de 82 partidos y compartir tu legado.",
    url: "/es/guides",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }, { name: "Guías", href: "/es/guides" }])} />
      <JsonLd data={buildHowToSchema(
        "Cómo construir tu Hooper en HooperVault",
        "Crea al jugador de baloncesto de tus sueños en 5 pasos sencillos: draftea habilidades, elige un modo, lee tu arquetipo, simula la temporada y comparte tu legado.",
        [
          { name: "Elige las leyendas", text: "Draftea 13 habilidades legendarias, inspiradas en los mayores jugadores de baloncesto de la historia, repartidas entre tiro, finalización, creación de juego, defensa y atributos mentales." },
          { name: "Elige un modo", text: "Elige el modo clásico con todos los valores visibles o el modo ciego, en el que drafteas solo con tu instinto. Ambos modos desbloquean los mismos arquetipos." },
          { name: "Lee el arquetipo", text: "Tras 13 elecciones recibes tu identidad de arquetipo, como Superestrella de los Dos Lados, Leyenda Splash o General de Pista. Determina tus badges." },
          { name: "Simula la temporada", text: "Juega un calendario de 82 partidos contra rivales generados. Gana partidos, encadena rachas y supera cuatro rondas de playoffs para conquistar el campeonato." },
          { name: "Comparte tu legado", text: "Recibe una página de resultados permanente con tu tarjeta de legado completa: atributos, estadísticas de temporada, recorrido en playoffs, premios e historia. Compártela o descárgala." },
        ]
      )} />
      <JsonLd data={buildFAQSchema([
        { question: "¿Qué es HooperVault?", answer: "HooperVault es un simulador gratuito de builds de baloncesto en el que drafteas habilidades legendarias inspiradas en los mayores jugadores de la NBA, creas tu propio jugador, simulas una temporada de 82 partidos y compartes tu tarjeta de legado única." },
        { question: "¿Es HooperVault un creador de jugadores de baloncesto?", answer: "Sí. HooperVault es un creador de jugadores de baloncesto en el navegador en el que drafteas 13 habilidades legendarias, eliges un arquetipo y pones a prueba tu build en una temporada simulada completa de 82 partidos. Sin descargas ni registro." },
        { question: "¿Cuántas habilidades tengo que draftear?", answer: "Drafteas 13 habilidades repartidas en cinco categorías: tiro, finalización, creación de juego, defensa y mental. Cada habilidad añade puntos a atributos concretos y da forma a tu arquetipo." },
        { question: "¿Cómo funciona el draft de HooperVault?", answer: "El draft tiene 13 rondas. En cada ronda eliges una habilidad legendaria de un pool de grandes jugadores de baloncesto. Tu elección determina los valores de tus atributos, tu arquetipo y el acceso a badges. Puedes jugar en modo clásico, ciego o caos." },
        { question: "¿Cuál es la diferencia entre el modo clásico y el modo ciego?", answer: "El modo clásico muestra todos los valores de atributos durante el draft, para que puedas optimizar estratégicamente. El modo ciego oculta los valores, así que drafteas solo con los nombres de las habilidades y tu conocimiento de baloncesto." },
        { question: "¿Qué modo de draft es el mejor para principiantes?", answer: "El modo clásico es el mejor para principiantes, ya que muestra todos los valores de atributos. Puedes aprender cómo reparten puntos las habilidades observando cómo cambian los números durante el draft." },
        { question: "¿Qué es un arquetipo?", answer: "Un arquetipo es la identidad de tu build, determinada por tus 13 elecciones de habilidades. Algunos ejemplos son Leyenda Splash (tirador de élite), General de Pista (organizador) y Protector del Aro (ancla defensiva). Cada arquetipo desbloquea badges concretos." },
        { question: "¿Qué arquetipos hay en HooperVault?", answer: "HooperVault tiene 6 arquetipos: Leyenda Splash (tirador), General de Pista (organizador), Superestrella de los Dos Lados (equilibrado), Slasher Legendario (finalizador), Protector del Aro (defensor) y Alero Versátil (completo). Tu arquetipo lo determinan tus elecciones de habilidades." },
        { question: "¿Puedo compartir mi build?", answer: "¡Sí! Cada build recibe una página de resultados permanente y compartible con tu tarjeta de legado completa: atributos, estadísticas de temporada, resultados de playoffs, premios e historia. También puedes descargar una imagen de tarjeta para publicarla en redes sociales." },
        { question: "¿Es gratis HooperVault?", answer: "Sí, HooperVault es completamente gratuito. Sin registro ni mecánicas de pago para ganar. Draftea, construye, simula y comparte." },
        { question: "¿Es esto un juego oficial de la NBA?", answer: "No. HooperVault es un proyecto independiente hecho por fans, sin afiliación ni respaldo de la NBA, la NBPA, 2K ni ninguna otra organización de baloncesto. Los nombres de los jugadores y las referencias de habilidades se utilizan solo con fines de entretenimiento e información." },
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
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Aprende a dominar el Vault</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">Guías</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Todo lo que necesitas saber para draftear con más inteligencia, construir builds más fuertes y simular una temporada legendaria.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-10">
            <GuideItem number="01" title="Cómo funciona el draft" body="Tienes 13 elecciones. Cada elección es una habilidad legendaria que suma puntos a un atributo concreto. El orden y la combinación de habilidades determinan los valores finales, el arquetipo y la historia de tu Hooper." />
            <GuideItem number="02" title="Elige un modo" body="El modo clásico ofrece un draft equilibrado con todos los valores visibles. El modo ciego oculta los valores y te obliga a confiar en los nombres y tu instinto. Ambos modos desbloquean los mismos arquetipos; el desafío está en el camino." />
            <GuideItem number="03" title="Lee el arquetipo" body="Tras 13 elecciones recibes un arquetipo como Superestrella de los Dos Lados, Leyenda Splash o General de Pista. Esa es la identidad de tu build y determina los badges que puedes desbloquear." />
            <GuideItem number="04" title="Simula la temporada" body="Un calendario de 82 partidos pone a prueba tu build contra rivales generados. Las victorias, los duelos de rivalidades y las rachas alimentan la leyenda de tu Hooper. Llega a los playoffs y supera cuatro rondas para conquistar el campeonato." />
            <GuideItem number="05" title="Comparte tu legado" body="Cada build recibe una página de resultados permanente con tu tarjeta de legado completa: atributos, estadísticas de temporada, recorrido en playoffs, premios e historia. Comparte el enlace o descarga una imagen de tarjeta para publicarla donde quieras." />
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6 text-center">Descubre más</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <ExploreCard href="/es/builds" title="Guías de Builds" body="20 builds optimizados con habilidades y objetivos de atributos." />
              <ExploreCard href="/es/archetypes" title="Arquetipos" body="Descubre cada estilo de juego que tu Hooper puede llegar a ser." />
              <ExploreCard href="/es/legends" title="Habilidades Legendarias" body="Explora habilidades legendarias por categoría e inspiración." />
              <ExploreCard href="/es/basketball-player-builder" title="Creador de Jugadores de Baloncesto" body="Crea tu propio jugador con el creador gratuito en el navegador." />
              <ExploreCard href="/es/blog" title="Blog de Estrategia" body="Guías de estrategia de draft, análisis de builds y consejos de temporada." />
              <ExploreCard href="/es/blog/build-a-bucket-nba-game" title="Build a Bucket" body="Cómo draftear un anotador que aguante 82 partidos." />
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
      <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50]">Ver <ChevronRight className="h-4 w-4" /></span>
    </Link>
  );
}

function GuideItem({ number, title, body }: { number: string; title: string; body: string }) {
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
