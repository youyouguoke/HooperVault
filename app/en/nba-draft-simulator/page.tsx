import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageEvent } from "@/components/analytics/PageEvent";
import { NbaDraftSimulator } from "@/components/seo/NbaDraftSimulator";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  NBA_DRAFT_SIMULATOR_LINKS,
  body,
  description,
  faq,
  sections,
  title,
} from "@/data/nba-draft-simulator";

const RELATED = [
  {
    href: "/en/basketball-player-builder",
    label: NBA_DRAFT_SIMULATOR_LINKS[0].label,
    body: NBA_DRAFT_SIMULATOR_LINKS[0].body,
  },
  {
    href: "/en/build-a-bucket-nba-game",
    label: NBA_DRAFT_SIMULATOR_LINKS[1].label,
    body: NBA_DRAFT_SIMULATOR_LINKS[1].body,
  },
  {
    href: "/en",
    label: NBA_DRAFT_SIMULATOR_LINKS[2].label,
    body: NBA_DRAFT_SIMULATOR_LINKS[2].body,
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "nba draft simulator",
    "nba draft order",
    "draft lottery simulator",
    "career trajectory",
  ],
  alternates: {
    canonical: "/en/nba-draft-simulator",
    languages: {
      en: "/en/nba-draft-simulator",
      "x-default": "/en/nba-draft-simulator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title,
    description,
    url: "/en/nba-draft-simulator",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "nba draft simulator",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title,
    description,
    images: ["https://hoopervault.com/images/og-default.jpg"],
  },
};

export default function NbaDraftSimulatorPage() {
  return (
    <>
      <PageEvent event="nba_draft_simulator_view" data={{ lang: "en" }} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              One season · Draft order · Career arc
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              nba draft simulator
            </h1>
            <p className="text-lg text-[#A8A8B3] mb-4">{description}</p>
            <p className="text-sm text-[#A8A8B3] leading-relaxed">{body}</p>
            <p className="mt-6 text-sm">
              <Link href="/en/basketball-player-builder" className="font-semibold text-[#F2CA50] hover:underline">
                Basketball player builder
              </Link>
              <span className="mx-2 text-white/20">|</span>
              <Link href="/en/build-a-bucket-nba-game" className="font-semibold text-[#F2CA50] hover:underline">
                Build a bucket NBA game
              </Link>
              <span className="mx-2 text-white/20">|</span>
              <Link href="/en" className="font-semibold text-[#F2CA50] hover:underline">
                Home
              </Link>
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <NbaDraftSimulator />
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto space-y-8">
            {sections.map((section) => (
              <article key={section.id} id={section.id}>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-3">
                  {section.heading}
                </h2>
                <p className="text-[#A8A8B3] leading-relaxed">{section.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
              FAQ
            </h2>
            <div className="space-y-4">
              {faq.map((item) => (
                <details key={item.question} className="glass-card rounded-xl p-5 group">
                  <summary className="cursor-pointer list-none font-semibold text-white flex items-center justify-between gap-3">
                    {item.question}
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="mt-3 text-sm text-[#A8A8B3] leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6 text-center">
              Keep going
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              {RELATED.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all"
                >
                  <span className="flex items-center justify-between text-white font-medium group-hover:text-[#F2CA50]">
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </span>
                  <span className="mt-2 block text-sm text-[#A8A8B3] leading-relaxed">{link.body}</span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
