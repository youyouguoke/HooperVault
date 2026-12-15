import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { AnalyticsTags } from "@/components/analytics/AnalyticsTags";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { JsonLd, buildWebSiteSchema } from "@/components/seo/JsonLd";

const siteUrl = "https://hoopervault.com";
const ogImage = `${siteUrl}/images/og-default.jpg`;
const ogImageMeta = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "HooperVault - Build your dream basketball player with legendary skills",
};

const ADSTERRA_SOCIAL_SRC =
  "https://bauval.org/14/8fe6de0904b3f055b08576d55beec041";

export const metadata: Metadata = {
  title: {
    default: "HooperVault - Build Your Ultimate Hooper",
    template: "%s | HooperVault",
  },
  description:
    "Combine legendary basketball skills, build your dream player, simulate your career, and create a shareable legacy. The basketball build simulator for NBA fans.",
  keywords: [
    "hooper vault",
    "basketball player builder",
    "NBA build game",
    "basketball season simulator",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      "zh-CN": "/zh-CN",
      "x-default": "/en",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "HooperVault - Build Your Ultimate Hooper",
    description:
      "Combine legendary basketball skills, build your dream player, simulate your career, and create a shareable legacy.",
    url: "/en",
    images: [ogImageMeta],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title: "HooperVault - Build Your Ultimate Hooper",
    description:
      "Combine legendary basketball skills, build your dream player, simulate your career, and create a shareable legacy.",
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "manifest", url: "/site.webmanifest" },
    ],
  },
};

const websiteJsonLd = buildWebSiteSchema();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <JsonLd data={websiteJsonLd} />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://plausible.shipsolo.io" />
        <link rel="preconnect" href="https://feedback-hub.youyouguoke.workers.dev" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0B0B12] text-white">
        <AuthProvider>
          <AnalyticsTags />
        <Script
          src="https://feedback-hub.youyouguoke.workers.dev/widget.js"
          data-site-id="hoopervault"
          strategy="lazyOnload"
        />
        <Header />
        {/* 728x90 banner (desktop) / 320x50 banner (mobile) — each with its own atOptions via IIFE */}
        <div className="ad-slot ad-slot-728x90" aria-hidden="true">
          <script data-cfasync="false"{""}
            (function () {
              var atOptions = {
                key: "7fa807a8a9ca55f58cf6f53e2c870de9",
                format: "iframe",
                height: 90,
                width: 728,
                params: {},
              };
              var s = document.createElement("script");
              s.src = "https://bauval.org/22/" + atOptions.key + "/invoke.js";
              document.write("");
              document.currentScript.parentElement.appendChild(s);
            })();
          {""}</script>
        </div>
        <div className="ad-slot ad-slot-320x50" aria-hidden="true">
          <script data-cfasync="false"{""}
            (function () {
              var atOptions = {
                key: "bafe0202529cccda001d52a8ea8449f0",
                format: "iframe",
                height: 50,
                width: 320,
                params: {},
              };
              var s = document.createElement("script");
              s.src = "https://bauval.org/22/" + atOptions.key + "/invoke.js";
              document.write("");
              document.currentScript.parentElement.appendChild(s);
            })();
          {""}</script>
        </div>
        <main className="flex-1">{children}</main>
        {/* 300x250 banner + Native Banner at the end of the content area */}
        <div className="ad-slot ad-slot-300x250" aria-hidden="true">
          <script data-cfasync="false"{""}
            (function () {
              var atOptions = {
                key: "4491a8b591f091213e3bc24036bab1b0",
                format: "iframe",
                height: 250,
                width: 300,
                params: {},
              };
              var s = document.createElement("script");
              s.src = "https://bauval.org/22/" + atOptions.key + "/invoke.js";
              document.write("");
              document.currentScript.parentElement.appendChild(s);
            })();
          {""}</script>
        </div>
        <div className="ad-slot ad-slot-native" aria-hidden="true">
          <div id="container-ec544894c3d421c5e5259ac71f3328af"></div>
          <script data-cfasync="false" src="https://bauval.org/21/ec544894c3d421c5e5259ac71f3328af/invoke.js"></script>
        </div>
        {/* Smartlink */}
        <div className="ad-slot ad-slot-smartlink">
          <a
            href="https://araplhn.org/4/4303cfddf50179a4b0b1f12b4deb42fc"
            target="_blank"
            rel="noopener nofollow sponsored"
            className="text-sm text-[#A8A8B3] underline hover:text-white"
          >
            Sponsored
          </a>
        </div>
        <Footer />
        </AuthProvider>
        {/* Adsterra social bar — right above </body> per dashboard instructions */}
        <script data-cfasync="false" src={ADSTERRA_SOCIAL_SRC}></script>
      </body>
    </html>
  );
}
