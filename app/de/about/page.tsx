import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Über uns",
  description: "HooperVault ist ein von Fans gebautes Basketball-Labor, in dem du legendäre Skills draftest, einen einzigartigen Hooper baust und eine Saison mit 82 Spielen simulierst. Keine echten Kader, kein Pay-to-win.",
  keywords: ["hooper vault", "Basketball-Spieler-Builder", "NBA-Build-Game", "Basketball-Saison-Simulator"],
  alternates: {
    canonical: "/de/about",
    languages: { en: "/en/about", "zh-CN": "/zh-CN/about", fr: "/fr/about", de: "/de/about", es: "/es/about", "x-default": "/en/about" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Über uns",
    description: "HooperVault ist ein von Fans gebautes Basketball-Labor, in dem du legendäre Skills draftest, einen einzigartigen Hooper baust und eine Saison mit 82 Spielen simulierst.",
    url: "/de/about",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Startseite", href: "/de" }, { name: "Über uns", href: "/de/about" }])} />
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Unsere Mission
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Über HooperVault
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              HooperVault ist ein von Fans gebautes Basketball-Labor, in dem du legendäre Skills draftest, einen einzigartigen Hooper baust und eine Saison mit 82 Spielen simulierst. Keine echten Kader. Kein Pay-to-win. Nur deine Entscheidungen, dein Spieler und die Stats, die es beweisen.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-12">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Was ist HooperVault?</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Wir lieben Basketball-Builds. Aber anstatt dich hinter Ratings einzusperren, die du nicht kontrollierst, gibt dir HooperVault einen cleanen Draft-Tisch: 13 Runden, 3 Skill-Pools, ein permanenter Hooper. Jeder Skill verändert deine Attribute, deine Badges und deine Geschichte. Das Ergebnis ist eine Spielerkarte, die du wirklich selbst gebaut hast.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Draft", desc: "Wähle 13 legendäre Skills aus Finishing, Shooting, Playmaking und Defense." },
                { title: "Build", desc: "Wähle eine Position und einen Modus, die deine Basis-Attribute definieren." },
                { title: "Simulation", desc: "Simuliere eine Saison mit 82 Spielen und sieh, wie sich deine Entscheidungen in Siege verwandeln." },
              ].map((item) => (
                <div key={item.title} className="glass-card rounded-xl p-6">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm uppercase tracking-wider text-[#F2CA50] mb-2">{item.title}</h3>
                  <p className="text-[#A8A8B3] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Für wen?</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Für Basketball-Fans, Fantasy-Spieler, 2K-Build-Junkies und alle, die schon mal über den perfekten All-Time-Point-Guard debattiert haben. HooperVault ist gemacht für diejenigen, die Basketball-Theorie genauso lieben wie das Spiel selbst.
              </p>
            </div>

            <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
              <p className="text-white/90 italic leading-relaxed">
                „Wir wollen nicht die NBA oder 2K ersetzen. Wir bauen das einfachste und wiederspielbarste Basketball-Build-Tool im Internet."
              </p>
              <p className="text-[#F2CA50] text-sm mt-4 font-[family-name:var(--font-space-grotesk)] uppercase tracking-wider">— Das HooperVault-Team</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
