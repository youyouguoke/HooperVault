import type { Metadata } from "next";

// Interactive app route: noindex to prevent index bloat; self-canonical +
// hreflang keep language signals clean. Real entry points (/build/mode)
// remain indexable via their own page metadata.
export const metadata: Metadata = {
  alternates: {
    canonical: "/zh-CN/build/preview",
    languages: {en: "/en/build/preview", "zh-CN": "/zh-CN/build/preview", fr: "/fr/build/preview", de: "/de/build/preview", es: "/es/build/preview", "x-default": "/en/build/preview"},
  },
  robots: { index: false, follow: true },
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
