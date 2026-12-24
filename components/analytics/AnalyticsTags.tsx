"use client";

import { useEffect } from "react";

type AnalyticsTagsConfig = {
  ga4?: string;
  clarity?: string;
  cloudflare?: string;
  gtm?: string;
  plausible?: {
    src?: string;
    domain?: string;
  };
};

// Must match the declaration in lib/analytics.ts exactly: both files merge
// into the same Window interface, and mismatched property types fail the build.
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ClarityFn;
  }
}

/** Supplied production ids, used when the settings API is unavailable. */
const DEFAULT_ANALYTICS_TAGS: AnalyticsTagsConfig = {
  ga4: "G-YCFDTDKMTQ",
  clarity: "zrc7lh4bm0",
  cloudflare: "1d7a053de4a4483b8bc0045bb96e11e0",
  gtm: "GTM-5JQ7RFGQ",
  plausible: {
    src: "https://plausible.shipsolo.io/js/script.js",
    domain: "hoopervault.com",
  },
};

let loaded = false;

function appendScript(src: string, attributes?: Record<string, string>) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  if (attributes) {
    for (const [key, value] of Object.entries(attributes)) {
      script.setAttribute(key, value);
    }
  }
  document.head.appendChild(script);
}

function loadAnalyticsTags(tags: AnalyticsTagsConfig) {
  if (loaded) return;
  loaded = true;

  if (tags.ga4 && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    const gtag = function () {
      const dataLayer = window.dataLayer;
      if (dataLayer) dataLayer.push(arguments);
    } as (...args: unknown[]) => void;
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", tags.ga4);
    appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tags.ga4)}`);
  }

  if (tags.clarity) {
    window.clarity =
      window.clarity ||
      function () {
        (window.clarity!.q = window.clarity!.q || []).push(Array.from(arguments) as unknown[]);
      };
    appendScript(`https://www.clarity.ms/tag/${encodeURIComponent(tags.clarity)}`);
  }

  if (tags.gtm) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    appendScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tags.gtm)}`);
  }

  if (tags.cloudflare) {
    appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
      "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
    });
  }

  if (tags.plausible?.src) {
    const script = document.createElement("script");
    script.defer = true;
    script.src = tags.plausible.src;
    if (tags.plausible.domain) script.setAttribute("data-domain", tags.plausible.domain);
    document.head.appendChild(script);
  }
}

async function fetchAnalyticsTags(): Promise<AnalyticsTagsConfig | null> {
  const response = await fetch("/api/_site/settings", {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) return null;
  const data = (await response.json()) as { analyticsTags?: AnalyticsTagsConfig | null };
  return data.analyticsTags ?? null;
}

export function AnalyticsTags() {
  useEffect(() => {
    const productionHost =
      typeof window !== "undefined" && window.location.hostname === "hoopervault.com";
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production" && !productionHost) return;

    let cancelled = false;
    // Settings are best-effort; when unavailable the supplied production ids
    // are used directly so loaders work independent of API/database.
    void fetchAnalyticsTags()
      .catch(() => null)
      .then((tags) => {
        if (!cancelled) loadAnalyticsTags(tags ?? DEFAULT_ANALYTICS_TAGS);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
