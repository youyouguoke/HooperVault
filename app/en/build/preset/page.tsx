import type { Metadata } from "next";
import { PresetBuilder } from "@/components/build/PresetBuilder";

export const metadata: Metadata = {
  title: "Build a Hooper – Preset Builder",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/en/build/preset",
    languages: {en: "/en/build/preset", "zh-CN": "/zh-CN/build/preset", fr: "/fr/build/preset", de: "/de/build/preset", es: "/es/build/preset", "x-default": "/en/build/preset"},
  },
};

export default function PresetPage() {
  return <PresetBuilder lang="en" />;
}
