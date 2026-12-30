import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageEvent } from "@/components/analytics/PageEvent";
import { NbaCareerSimulator } from "@/components/seo/NbaCareerSimulator";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  NBA_CAREER_SIMULATOR_LINKS,
  body,
  canonical,
  description,
  faq,
  h1,
  hint,
  keywords,
  kicker,
  sections,
  title,
} from "@/data/nba-career-simulator";

const CANONICAL = `https://hoopervault.com${canonical}`;

export const metadata: Metadata = {
  title,
  description,
  keywords: [...keywords],
  alternates: {
    canonical: CANONICAL,
    languages: {
      en: CANONICAL,
      "x-default": CANONICAL,
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title,
    description,
    url: CANONICAL,
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "nba career simulator",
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

export default function NbaCareerSimulatorPage() {
  return (
    <>
      <PageEvent event="nba_career_simulator_view" data={{ lang: "en" }} />
      <div className="relative border-b border-white/8 bg-[#111317] pt-16 pb-4">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="stadium-glow" />
        </div>
        <Container>
          <div className="relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-2 text-[10px] font-bold uppercase leading-tight tracking-widest text-[#F2CA50]">
                {kicker}
              </p>
              <h1 className="mb-2 font-[family-name:var(--font-anton)] text-3xl uppercase leading-none tracking-wide text-white md:text-5xl md:leading-tight">
                {h1}
              </h1>
              <p id="post-h1-hint" className="post-h1-hint">
                {hint}
              </p>
              <nav aria-label="Related English pages" className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
                {NBA_CAREER_SIMULATOR_LINKS.map((link, index) => (
                  <span key={link.href} className="inline-flex items-center gap-2">
                    {index > 0 ? (
                      <span className="text-white/20" aria-hidden="true">
                        |
                      </span>
                    ) : null}
                    <Link href={link.href} className="font-semibold text-[#F2CA50] hover:underline">
                      {link.label}
                    </Link>
                  </span>
                ))}
              </nav>
            </div>
            <div className="mt-3">
              <NbaCareerSimulator />
            </div>
          </div>
        </Container>
      </div>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            <p className="leading-relaxed text-[#A8A8B3]">{description}</p>
            <p className="leading-relaxed text-[#A8A8B3]">{body}</p>
            {sections.map((section) => (
              <article key={section.id} id={section.id}>
                <h2 className="mb-3 font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white md:text-3xl">
                  {section.heading}
                </h2>
                <p className="leading-relaxed text-[#A8A8B3]">{section.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white md:text-3xl">
              FAQ
            </h2>
            <div className="space-y-4">
              {faq.map((item) => (
                <details key={item.question} className="glass-card group rounded-xl p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-white">
                    {item.question}
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8A8B3]">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-6 text-center font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
              Keep going
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              {NBA_CAREER_SIMULATOR_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="glass-card group rounded-xl p-5 transition-all hover:bg-white/5"
                >
                  <span className="flex items-center justify-between font-medium text-white group-hover:text-[#F2CA50]">
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-[#A8A8B3]">{link.body}</span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
