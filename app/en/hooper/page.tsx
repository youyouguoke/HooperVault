import type { Metadata } from "next";
import { Suspense } from "react";
import { HooperResultClient } from "./ResultClient";

export const metadata: Metadata = {
  title: "Build a Hooper – Your Custom Basketball Player",
  description:
    "Your custom basketball player built from legendary NBA skills. View the OVR, 13-skill radar, season record, and legacy story of your Hooper.",
  keywords: ["build a hooper", "custom basketball player", "basketball player builder", "NBA player builder"],
  alternates: {
    canonical: "/en/hooper",
    languages: {
      en: "/en/hooper",
      "zh-CN": "/zh-CN/hooper",
      fr: "/fr/hooper",
      de: "/de/hooper",
    es: "/es/hooper",
    },
  },
  openGraph: {
    type: "website",
    title: "Build a Hooper – Your Custom Basketball Player | HooperVault",
    description: "Your custom basketball player built from legendary NBA skills. View the OVR, 13-skill radar, season record, and legacy story of your Hooper.",
    url: "/en/hooper",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "A custom Hooper built from legendary NBA skills on HooperVault",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build a Hooper – Your Custom Basketball Player | HooperVault",
    description: "Your custom basketball player built from legendary NBA skills.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HooperPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111317]" />}>
      <HooperResultClient lang="en" />
    </Suspense>
  );
}
