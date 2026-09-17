"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

type EventData = Record<string, string | number | boolean | undefined>;

/**
 * Fires a funnel event once on mount. For server pages that need
 * page-view-level tracking (homepage_view, mode_view, leaderboard_view).
 * Dedupes by event+pathname within the session so React remounts on
 * client-side navigation don't double-count.
 */
const firedKeys = new Set<string>();

export function PageEvent({ event, data }: { event: Parameters<typeof trackEvent>[0]; data?: EventData }) {
  // Fire exactly once per mount; data is captured at mount time.
  useEffect(() => {
    const key = `${event}:${window.location.pathname}`;
    if (firedKeys.has(key)) return;
    firedKeys.add(key);
    trackEvent(event, data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
