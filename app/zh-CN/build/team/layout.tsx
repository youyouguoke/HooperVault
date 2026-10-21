import type { Metadata } from "next";

// Interactive app route: noindex to prevent index bloat; self-canonical +
// hreflang keep language signals clean. Real entry points (/build/mode)
// remain indexable via their own page metadata.
export const metadata: Metadata = {
  alternates: {
    canonical: "/zh-CN/build/team",
    languages: {en: "/en/build/team", "zh-CN": "/zh-CN/build/team", fr: "/fr/build/team", de: "/de/build/team", es: "/es/build/team", "x-default": "/en/build/team"},
  },
  robots: { index: false, follow: true },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
