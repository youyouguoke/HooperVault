import type { Metadata } from "next";

// Interactive app route: noindex to prevent index bloat; self-canonical +
// hreflang keep language signals clean. Real entry points (/build/mode)
// remain indexable via their own page metadata.
export const metadata: Metadata = {
  alternates: {
    canonical: "/zh-CN/build/position",
    languages: {en: "/en/build/position", "zh-CN": "/zh-CN/build/position", fr: "/fr/build/position", de: "/de/build/position", es: "/es/build/position", "x-default": "/en/build/position"},
  },
  robots: { index: false, follow: true },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
