import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Juego NBA Build a Bucket | HooperVault",
  description:
    "Juega gratis al juego NBA Build a Bucket. Draftea leyendas del baloncesto, roba sus skills, construye tu propio jugador y simula una temporada de 82 partidos.",
  keywords: [
    "juego nba build a bucket",
    "juego build a bucket",
    "crear jugador",
    "creador de jugador nba",
    "creador de jugadores de baloncesto",
    "jugador de baloncesto propio",
    "jugador estilo nba",
    "skills de baloncesto",
    "leyenda del baloncesto",
    "juego de baloncesto",
    "temporada de 82 partidos",
    "simulador de temporada de baloncesto",
  ],
  alternates: {
    canonical: "/es/build-a-bucket-nba-game",
    languages: {
      en: "/en/build-a-bucket-nba-game",
      "zh-CN": "/zh-CN/build-a-bucket-nba-game",
      fr: "/fr/build-a-bucket-nba-game",
      de: "/de/build-a-bucket-nba-game",
      es: "/es/build-a-bucket-nba-game",
      "x-default": "/en/build-a-bucket-nba-game",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Juego NBA Build a Bucket | HooperVault",
    description:
      "Juega gratis al juego NBA Build a Bucket. Draftea leyendas del baloncesto, roba sus skills, construye tu propio jugador y simula una temporada de 82 partidos.",
    url: "/es/build-a-bucket-nba-game",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  {
    question: "¿Qué es el juego NBA Build a Bucket?",
    answer:
      "El juego NBA Build a Bucket es un juego de creación de jugadores de baloncesto en el que creas tu propio jugador drafteando leyendas del baloncesto y eligiendo sus skills. HooperVault te deja construir tu jugador y poner a prueba el resultado en una temporada de 82 partidos.",
  },
  {
    question: "¿Puedo crear un jugador estilo NBA?",
    answer:
      "Sí. HooperVault te permite crear tu propio jugador de baloncesto estilo NBA drafteando los skills de jugadores legendarios en un draft de 13 rondas.",
  },
  {
    question: "¿El juego NBA Build a Bucket es gratis?",
    answer:
      "Sí. HooperVault es gratuito en tu navegador. Puedes construir tu jugador de baloncesto, draftear skills legendarios y lanzar una simulación de temporada completa.",
  },
  {
    question: "¿Cómo funciona el creador de jugadores de baloncesto?",
    answer:
      "Cada ronda te muestra un equipo de leyendas del baloncesto y un nuevo grupo de jugadores. Elige un jugador, roba un skill y construye tu Hooper hasta completar los 13 skills.",
  },
  {
    question: "¿Cuántos skills puedo elegir?",
    answer:
      "Tu Hooper nace de 13 skills de baloncesto que cubren anotación, playmaking, defensa, reboteo, atletismo, fuerza y rendimiento en el clutch.",
  },
  {
    question: "¿Qué pasa después de crear mi jugador?",
    answer:
      "Tu propio jugador de baloncesto entra en una simulación de temporada de 82 partidos. Verás la clasificación de la temporada, stats, resultados de playoffs y el resultado final de tu Hooper.",
  },
  {
    question: "¿Cuál es el mejor build de jugador de baloncesto?",
    answer:
      "No existe un único mejor build. Los Hooper más fuertes dependen de los skills disponibles en el draft y de lo bien que funcionan juntos durante una temporada completa.",
  },
  {
    question: "¿Funciona en el móvil?",
    answer:
      "Sí. HooperVault está construido como un juego de baloncesto en el navegador y funciona en escritorio, tablet y móviles.",
  },
];

const howToSteps = [
  {
    name: "Saca un equipo de leyendas",
    text: "Cada ronda empieza con un equipo de leyendas del baloncesto y una nueva selección de jugadores.",
  },
  {
    name: "Elige una leyenda",
    text: "Elige el jugador cuyo juego encaja mejor con el Hooper que quieres construir.",
  },
  {
    name: "Roba un skill",
    text: "Coge un skill de baloncesto de tu leyenda elegida y añádelo a tu propio jugador.",
  },
  {
    name: "Simula la temporada",
    text: "Completa tus 13 elecciones de skills y lanza a tu Hooper a una temporada de 82 partidos para ver cómo rinde el build.",
  },
];

const skills = [
  { abbr: "3PT", name: "Triple", group: "Anotación" },
  { abbr: "MID", name: "Media distancia", group: "Anotación" },
  { abbr: "FIN", name: "Finishing", group: "Anotación" },
  { abbr: "DNK", name: "Mate", group: "Anotación" },
  { abbr: "HAN", name: "Manejo", group: "Playmaking" },
  { abbr: "PAS", name: "Pase", group: "Playmaking" },
  { abbr: "PDEF", name: "Defensa perimetral", group: "Defense" },
  { abbr: "IDEF", name: "Defensa interior", group: "Defense" },
  { abbr: "BLK", name: "Tapón", group: "Defense" },
  { abbr: "REB", name: "Rebote", group: "Reboteo" },
  { abbr: "ATH", name: "Atletismo", group: "Físico" },
  { abbr: "STR", name: "Fuerza", group: "Físico" },
  { abbr: "CLU", name: "Clutch", group: "Mental" },
];

export default function BuildABucketNBAGameEsPage() {
  return (
    <>
      {/* JSON-LD Schemas */}
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Inicio", href: "/es" },
          { name: "Juego NBA Build a Bucket", href: "/es/build-a-bucket-nba-game" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          title: "Juego NBA Build a Bucket — Crea tu propio jugador de baloncesto | HooperVault",
          description:
            "Draftea leyendas del baloncesto, roba skills individuales, construye tu propio jugador y ponlo a prueba en una temporada completa de 82 partidos.",
          url: "/es/build-a-bucket-nba-game",
        })}
      />
      <JsonLd data={buildFAQSchema(faqs)} />
      <JsonLd
        data={buildHowToSchema(
          "Construye un jugador Build a Bucket NBA",
          "Draftea leyendas del baloncesto, roba un skill tras otro y construye tu propio Hooper para una temporada de 82 partidos.",
          howToSteps
        )}
      />

      {/* ==================== 01 HERO ==================== */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-20 pb-16 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-4">
              Juego de baloncesto gratuito en el navegador
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Juego NBA Build a Bucket
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Draftea leyendas del baloncesto, roba un skill tras otro y construye
              tu propio Hooper. Después guía tu creación a través de una temporada
              completa de 82 partidos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button asChild href="/es/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">
                  Construye tu Hooper <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">
                  Cómo funciona <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { value: "13", label: "Elecciones de skills" },
                { value: "30", label: "Equipos de leyendas" },
                { value: "1", label: "Skill por ronda" },
                { value: "82", label: "Partidos de temporada" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 02 HOW IT WORKS ==================== */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Cómo funciona el juego NBA Build a Bucket
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Cuatro pasos del draft de leyendas a la simulación de temporada. Cada
              elección forma tu propio jugador de baloncesto.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div
                key={step.name}
                className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors"
              >
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">
                  {step.name}
                </h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ==================== 03 WHAT IS A BUILD A BUCKET NBA GAME ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              ¿Qué es el juego NBA Build a Bucket?
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                El juego NBA Build a Bucket es un juego de baloncesto en el que creas
                tu propio jugador eligiendo los skills de jugadores legendarios. En
                lugar de simplemente mover deslizadores, tomas una serie de
                decisiones de draft que dan forma a tu propio jugador de baloncesto.
              </p>
              <p>
                En HooperVault drafteas leyendas del baloncesto, robas skills
                individuales, completas tu build de 13 rondas y pones a prueba a tu
                jugador en una temporada completa de 82 partidos. Cada decisión en el
                draft influye en el rendimiento de tu propio jugador en los momentos
                decisivos.
              </p>
              <p>
                El concepto es simple: cada leyenda del baloncesto en el tablero del
                draft tiene su propio juego. Eliges la leyenda cuyos skills encajan
                con tu estrategia, robas un skill de baloncesto y pasas a la
                siguiente ronda. Después de 13 rondas, tu propio jugador NBA está
                listo para la temporada.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 04 BUILD A BUCKET VS BUILD A PLAYER ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Build a Bucket vs. Build a Player
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Un juego de build a player suele centrarse en crear un personaje
                propio a partir de un gran conjunto de opciones. Un juego de build a
                bucket se enfoca más en la identidad de baloncesto y la capacidad de
                anotar.
              </p>
              <p>
                HooperVault combina ambas ideas. Construyes un jugador de baloncesto
                propio drafteando leyendas y robando skills individuales, y después
                descubres si tu build realmente rinde a lo largo de una temporada
                completa.
              </p>
              <p>
                La diferencia importa porque un juego de build a bucket te obliga a
                pensar en estrategia de baloncesto. No eliges simplemente la stat con
                mejor valoración. Eliges skills que juntas forman una identidad de
                jugador — un anotador, un base organizador, un defensor two-way o un
                Hooper polivalente y equilibrado.
              </p>
            </div>

            {/* Comparison Table */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">
                  Build a Player
                </h3>
                <ul className="space-y-2 text-[#A8A8B3] text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Personaje propio a partir de un gran conjunto de opciones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Foco en el aspecto y la elección de rol</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Distribución de stats con deslizadores</span>
                  </li>
                </ul>
              </div>
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">
                  Build a Bucket
                </h3>
                <ul className="space-y-2 text-[#A8A8B3] text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Identidad de baloncesto y foco en anotar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Decisiones de draft estratégicas entre jugadores legendarios</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Puesto a prueba en una simulación de temporada de 82 partidos</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 05 NBA PLAYER BUILDER ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Creador de jugadores NBA
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                ¿Buscas un creador de jugadores NBA? HooperVault te deja crear un
                jugador estilo NBA sin ajustar manualmente docenas de deslizadores.
                Draftea leyendas del baloncesto, elige los skills que encajan con tu
                estrategia y mira cómo crece tu Hooper con cada ronda.
              </p>
              <p>
                Cada creador de jugadores de baloncesto te ofrece un camino distinto
                para construir. Algunos usan sistemas de compra de puntos, otros
                arquetipos predefinidos. HooperVault usa un draft de skills en el que
                cada elección proviene de una leyenda real del baloncesto. No
                construyes solo una línea de stats — tomas prestadas las habilidades
                de las mayores estrellas de la NBA para crear un jugador de
                baloncesto propio que es solo tuyo.
              </p>
              <p>
                El creador de jugadores de baloncesto admite cualquier estilo de
                juego. Tanto si quieres construir un tirador perimetral, un pívot
                protector del aro, un base organizador como un alero slasher, el
                draft te da las herramientas. La temporada de 82 partidos pone a
                prueba si tu jugador estilo NBA realmente cumple lo que promete el
                build.
              </p>
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/es/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Construye tu jugador ahora <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 06 INTERACTIVE BUILDER PREVIEW ==================== */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Vista previa interactiva del builder
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Así es el draft. En cada ronda eliges una leyenda y robas un skill.
            </p>
          </div>

          {/* Draft Mockup */}
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3]">
                Construye tu Hooper
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">
                Ronda 4 / 13
              </span>
            </div>

            <p className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
              Elige tu leyenda
            </p>

            {/* Legend Cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {["Leyenda A", "Leyenda B", "Leyenda C"].map((name, i) => (
                <div
                  key={name}
                  className={`rounded-xl p-4 text-center border transition-colors ${
                    i === 1
                      ? "border-[#F2CA50]/50 bg-[#F2CA50]/10"
                      : "border-white/8 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-white/10 mb-2 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-anton)] text-sm text-[#A8A8B3]">
                      {i === 1 ? "★" : "?"}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs text-[#A8A8B3]">
                    {name}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-[family-name:var(--font-anton)] text-sm text-white uppercase tracking-wide mb-3">
              Elige un skill
            </p>

            {/* Skill Options */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {["3PT", "MID", "FIN", "CLU"].map((skill, i) => (
                <div
                  key={skill}
                  className={`rounded-lg p-3 text-center border transition-colors ${
                    i === 0
                      ? "border-[#F2CA50]/50 bg-[#F2CA50]/10"
                      : "border-white/8 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <span className="font-[family-name:var(--font-anton)] text-sm text-white">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild href="/es/build/mode" variant="primary" size="lg" className="w-full">
              <span className="flex items-center justify-center gap-2">
                Continuar <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>

          <div className="text-center mt-8">
            <Button asChild href="/es/build/mode" variant="primary" size="xl">
              <span className="flex items-center gap-2">
                Construye tu jugador ahora <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* ==================== 07 13 BASKETBALL SKILLS ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
                Construye tu propio jugador de baloncesto
              </h2>
              <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
                Cada Hooper se forma a partir de 13 skills de baloncesto. Tus
                elecciones determinan qué tipo de jugador creas y cómo rinde en la
                simulación de temporada.
              </p>
            </div>

            {/* Skill Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.abbr}
                  className="glass-card rounded-xl p-4 text-center hover:bg-white/5 transition-colors"
                >
                  <div className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]">
                    {skill.abbr}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>

            {/* Skill Groups */}
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  group: "Anotación",
                  skills: "3PT, MID, FIN, DNK",
                  desc: "Cuántos puntos puede anotar tu jugador desde cualquier parte de la pista.",
                },
                {
                  group: "Playmaking",
                  skills: "HAN, PAS",
                  desc: "Calidad y creación de tiros. Mejor playmaking significa mejores ocasiones en la simulación.",
                },
                {
                  group: "Defense",
                  skills: "PDEF, IDEF, BLK",
                  desc: "Stops en el perímetro y en el interior, además de protección del aro. La defensa gana los partidos ajustados.",
                },
                {
                  group: "Reboteo",
                  skills: "REB",
                  desc: "Segundas oportunidades y rebotes defensivos. Controla el ritmo del partido.",
                },
                {
                  group: "Físico",
                  skills: "ATH, STR",
                  desc: "Velocidad, explosividad y fuerza. La física potencia todos los demás skills.",
                },
                {
                  group: "Mental",
                  skills: "CLU",
                  desc: "Rendimiento en el clutch y bajo la presión de los playoffs.",
                },
              ].map((cat) => (
                <div key={cat.group} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-1">
                    {cat.group}
                  </h3>
                  <p className="text-xs text-white/60 font-[family-name:var(--font-space-grotesk)] mb-2">
                    {cat.skills}
                  </p>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 08 BUILD A BETTER BASKETBALL PLAYER ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Construye un mejor jugador de baloncesto
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                El skill con mejor valoración no siempre es la mejor elección. Un
                gran jugador de baloncesto necesita más de un camino para influir en
                un partido.
              </p>
              <p>
                Puedes construir un anotador de élite, un defensor two-way, un
                finalizador potente o un jugador polivalente y equilibrado. La
                verdadera prueba llega cuando tu propio jugador entra en la
                temporada de 82 partidos.
              </p>
              <p>
                El mejor build de jugador de baloncesto es aquel en el que cada
                skill refuerza la misma identidad. Un build de 75 de media con
                coherencia perfecta supera a un build de 85 con elecciones
                contradictorias. Piensa en estrategia de baloncesto, no solo en
                valores individuales de atributos.
              </p>
            </div>

            {/* Build Strategy Cards */}
            <div className="grid gap-4 md:grid-cols-3 mt-8">
              {[
                {
                  title: "Anotador de élite",
                  desc: "Maximiza 3PT, MID y FIN. Añade CLU para los partidos ajustados. Ideal para dominar en ataque.",
                },
                {
                  title: "Defensor two-way",
                  desc: "Equilibra PDEF, IDEF y BLK con suficiente anotación para permanecer en la pista. Los builds defensivos ganan series de playoffs.",
                },
                {
                  title: "Todoterreno equilibrado",
                  desc: "Reparte tus elecciones entre anotación, playmaking y defensa. Sin debilidades explotables para los rivales.",
                },
              ].map((build) => (
                <div key={build.title} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">
                    {build.title}
                  </h3>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{build.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 09 82-GAME SEASON ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Pon a prueba a tu jugador durante 82 partidos
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Tu build no termina con el draft. Después de 13 elecciones de
                skills, tu propio jugador de baloncesto entra en una temporada
                completa de 82 partidos. Sigue victorias, derrotas, stats de
                jugador, resultados y apariciones en playoffs para ver si tu build
                realmente funciona.
              </p>
              <p>
                El simulador de temporada de baloncesto evalúa cada atributo de
                forma global. Un anotador que no puede crear su propio tiro sufre
                contra una buena defensa. Un defensor que no puede anotar carga
                demasiado a sus compañeros. La temporada de 82 partidos expone cada
                fortaleza y cada debilidad de tu build.
              </p>
            </div>

            {/* Season Stats Visual */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { value: "82", label: "Partidos", sub: "Temporada completa" },
                { value: "58–24", label: "Récord", sub: "Mejor equipo" },
                { value: "Playoffs", label: "4 rondas", sub: "Al mejor de 7" },
                { value: "Campeón", label: "Final", sub: "Anillo conseguido" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-5 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-white mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-[#A8A8B3] mt-1">{stat.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/es/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Construye tu jugador <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 10 YOUR HOOPER RESULT ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Mira en qué se convierte tu Hooper
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-8">
              Cada build genera una identidad de jugador, un récord de temporada y
              una leyenda distintos.
            </p>

            {/* Result Card Mockup */}
            <div className="glass-card rounded-2xl p-6 md:p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mb-1">
                  Tu Hooper
                </p>
                <div className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]">
                  OVR 82
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { abbr: "3PT", val: "97" },
                  { abbr: "MID", val: "91" },
                  { abbr: "FIN", val: "95" },
                  { abbr: "PDEF", val: "88" },
                  { abbr: "REB", val: "82" },
                  { abbr: "CLU", val: "96" },
                ].map((attr) => (
                  <div key={attr.abbr} className="text-center">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                      {attr.abbr}
                    </div>
                    <div className="font-[family-name:var(--font-anton)] text-lg text-white">
                      {attr.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/8 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                    Récord
                  </div>
                  <div className="font-[family-name:var(--font-anton)] text-xl text-white">
                    61–21
                  </div>
                </div>
                <div className="glass-card rounded-lg px-4 py-2">
                  <span className="font-[family-name:var(--font-anton)] text-sm text-[#F2CA50] uppercase">
                    Campeón
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/es/hooper" variant="outline" size="lg">
                <span className="flex items-center gap-2">
                  Ver resultados de ejemplo <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 11 FAQ ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-2 text-center">
              ¿Preguntas antes del salto inicial?
            </h2>
            <p className="text-[#A8A8B3] text-center mb-8">
              Todo lo que necesitas saber antes de construir tu propio jugador de
              baloncesto.
            </p>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group glass-card rounded-xl overflow-hidden"
                >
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

      {/* ==================== 12 FINAL CTA ==================== */}
      <Section>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              ¿Listo para construir tu Hooper?
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              13 elecciones de skills. 30 equipos de leyendas. 82 partidos. Una
              carta de leyenda.
            </p>
            <Button asChild href="/es/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Construye tu Hooper <ChevronRight className="h-5 w-5" />
              </span>
            </Button>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
                Descubre más
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { href: "/es/basketball-player-builder", label: "Creador de Jugadores de Baloncesto" },
                  { href: "/es/guides", label: "Guía de Draft de HooperVault" },
                  { href: "/es/blog/build-a-bucket-nba-game", label: "Guía de estrategia Build a Bucket" },
                  { href: "/es/challenge", label: "Challenge diaria" },
                  { href: "/es/leaderboard", label: "Leaderboard" },
                  { href: "/es/blog/classic-vs-blind-vs-chaos", label: "Clásico vs. Blind vs. Chaos" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
                  >
                    <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                      {link.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
