"use client";

import type { Metadata } from "next";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ChevronRight } from "lucide-react";

type SeoPageHeaderProps = {
  title: string;
  subtitle?: string;
  ctaHref: string;
  ctaLabel: string;
  lang: "en" | "zh-CN" | "fr" | "de" | "es";
  onCtaClick?: () => void;
};

export function SeoPageHeader({ title, subtitle, ctaHref, ctaLabel, lang, onCtaClick }: SeoPageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
      <div className="stadium-glow" />
      <Container>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-[#A8A8B3] mb-6">{subtitle}</p>
          )}
          <Button asChild href={ctaHref} variant="primary" size="lg">
            <span className="flex items-center justify-center gap-2" onClick={onCtaClick}>
              {ctaLabel} <ChevronRight className="h-5 w-5" />
            </span>
          </Button>
        </div>
      </Container>
    </div>
  );
}

export function SeoSection({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <Section className={className}>
      <Container>
        {title && (
          <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-6">
            {title}
          </h2>
        )}
        {children}
      </Container>
    </Section>
  );
}

export function RelatedLinks({ links, lang }: { links: { href: string; label: string }[]; lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
        >
          <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">{link.label}</span>
          <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
        </Link>
      ))}
    </div>
  );
}

const POST_H1_HINTS: Record<string, { text: string; href: string }> = {
  en: {
    text: "Pick a position, steal 13 legendary skills and build your shareable player card in the 组人工具 builder →",
    href: "/en/build/mode",
  },
  "zh-CN": {
    text: "组人工具：选位置、选13个传奇技能，属性表自动定型六种原型并生成可分享球员卡 →",
    href: "/zh-CN/build/mode",
  },
  fr: {
    text: "Choisis un poste, vole 13 skills légendaires et crée ta carte de joueur partageable avec l'outil 组人工具 →",
    href: "/fr/build/mode",
  },
  de: {
    text: "Wähle eine Position, stiehl 13 Legendenskills und baue deine teilbare Spielerkarte mit dem 组人工具-Builder →",
    href: "/de/build/mode",
  },
  es: {
    text: "Elige posición, roba 13 skills legendarios y genera tu carta de jugador compartible en la 组人工具 de HooperVault →",
    href: "/es/build/mode",
  },
};

export function PostH1Hint() {
  const pathname = usePathname() || "/";
  useEffect(() => {
    const firstSegment = pathname.split("/")[1];
    const hint = POST_H1_HINTS[firstSegment] ?? POST_H1_HINTS.en;
    const main = document.querySelector("main");
    const h1 = main?.querySelector("h1");
    if (!h1 || document.getElementById("post-h1-hint")) return;
    const p = document.createElement("p");
    p.id = "post-h1-hint";
    p.className = "post-h1-hint";
    const a = document.createElement("a");
    a.href = hint.href;
    a.textContent = hint.text;
    p.appendChild(a);
    h1.insertAdjacentElement("afterend", p);
    return () => {
      p.remove();
    };
  }, [pathname]);
  return null;
}

export function CtaBanner({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-[#F2CA50]/10 to-[#FF5E07]/10 border border-[#F2CA50]/20 p-8 md:p-12 text-center">
      <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-4xl text-white uppercase tracking-wide mb-4">
        {title}
      </h2>
      <Button asChild href={href} variant="primary" size="xl">
        <span className="flex items-center justify-center gap-2">
          {label} <ChevronRight className="h-5 w-5" />
        </span>
      </Button>
    </div>
  );
}
