import type { Metadata } from "next";

// Interactive app route: noindex to prevent index bloat; self-canonical +
// hreflang keep language signals clean. Real entry points (/build/mode)
// remain indexable via their own page metadata.
export const metadata: Metadata = {
  alternates: {
    canonical: "/zh-CN/simulate",
    languages: {en: "/en/simulate", "zh-CN": "/zh-CN/simulate", fr: "/fr/simulate", de: "/de/simulate", es: "/es/simulate", "x-default": "/en/simulate"},
  },
  robots: { index: false, follow: true },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
