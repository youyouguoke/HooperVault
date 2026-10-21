import type { Metadata } from "next";

// Interactive app route: noindex to prevent index bloat; self-canonical +
// hreflang keep language signals clean. Real entry points (/build/mode)
// remain indexable via their own page metadata.
export const metadata: Metadata = {
  alternates: {
    canonical: "/zh-CN/build/draft",
    languages: {en: "/en/build/draft", "zh-CN": "/zh-CN/build/draft", fr: "/fr/build/draft", de: "/de/build/draft", es: "/es/build/draft", "x-default": "/en/build/draft"},
  },
  robots: { index: false, follow: true },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
