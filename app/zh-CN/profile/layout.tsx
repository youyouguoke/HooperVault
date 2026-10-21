import type { Metadata } from "next";

// Interactive app route: noindex to prevent index bloat; self-canonical +
// hreflang keep language signals clean. Real entry points (/build/mode)
// remain indexable via their own page metadata.
export const metadata: Metadata = {
  alternates: {
    canonical: "/zh-CN/profile",
    languages: {en: "/en/profile", "zh-CN": "/zh-CN/profile", fr: "/fr/profile", de: "/de/profile", es: "/es/profile", "x-default": "/en/profile"},
  },
  robots: { index: false, follow: true },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
