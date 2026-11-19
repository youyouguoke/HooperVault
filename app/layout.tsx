import type { Metadata } from "next";
import Script from "next/script";
import { Anton, Space_Grotesk, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { JsonLd, buildWebSiteSchema } from "@/components/seo/JsonLd";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "optional",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "optional",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "optional",
});

const siteUrl = "https://hoopervault.com";
const ogImage = `${siteUrl}/images/og-default.jpg`;
const ogImageMeta = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "HooperVault - Build your dream basketball player with legendary skills",
};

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
      className={`${anton.variable} ${spaceGrotesk.variable} ${hankenGrotesk.variable} h-full antialiased`}
    >
      <head>
        <JsonLd data={websiteJsonLd} />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://plausible.shipsolo.io" />
        <link rel="preconnect" href="https://feedback-hub.youyouguoke.workers.dev" />
        {/* Adsterra popunder — right before </head> per dashboard instructions; native tag so it lands in exported HTML */}
        {process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC ? (
          <script
            data-cfasync="false"
            src={process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC}
          ></script>
        ) : null}
      </head>
      <body className="min-h-full flex flex-col bg-[#0B0B12] text-white">
        <AuthProvider>
          {/* Plausible Analytics */}
          <Script
          defer
          data-domain="hoopervault.com"
          src="https://plausible.shipsolo.io/js/script.js"
          strategy="afterInteractive"
        />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YCFDTDKMTQ"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-YCFDTDKMTQ');
        `}</Script>
        <Script
          src="https://feedback-hub.youyouguoke.workers.dev/widget.js"
          data-site-id="hoopervault"
          strategy="lazyOnload"
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        </AuthProvider>
        {/* Adsterra social bar — right above </body> per dashboard instructions */}
        {process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_SRC ? (
          <script
            data-cfasync="false"
            src={process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_SRC}
          ></script>
        ) : null}
      </body>
    </html>
  );
}
