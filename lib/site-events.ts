/**
 * HooperVault site events: the one helper that reports to the site's own
 * Worker at POST /api/_site/events. Nothing else in the site posts there.
 *
 * - No-op outside the browser.
 * - page_view is reported once per page load, on the first tracked event.
 * - Aggregate mode (the site's default): every event is an anonymous count,
 *   no sid, nothing kept in the browser.
 * - The same event also goes to the analytics platforms the page loads
 *   (GA4 / Plausible) through lib/analytics.ts, so nothing is reported twice
 *   to the Worker.
 */

type EventData = Record<string, string | number | boolean | undefined>;

import { trackEvent as trackVendorEvent } from "@/lib/analytics";

type VendorEventName = Parameters<typeof trackVendorEvent>[0];

const ENDPOINT = "/api/_site/events";

let pageViewSent = false;

/** Props of the single page_view: entrance, referrer, utm_source. */
function pageViewProps(): EventData {
  const props: EventData = {};

  const nav = performance.getEntriesByType("navigation")[0] as
    | { type?: string }
    | undefined;
  const reloaded = nav?.type === "reload";

  let referrerHost: string | undefined;
  try {
    if (document.referrer) {
      referrerHost = new URL(document.referrer).hostname;
    }
  } catch {
    referrerHost = undefined;
  }

  if (!reloaded && !referrerHost) props.entrance = true;
  if (referrerHost && referrerHost !== window.location.hostname) {
    props.referrer = referrerHost;
  }

  const utm = new URL(window.location.href).searchParams.get("utm_source");
  if (utm) props.utm_source = utm;

  return props;
}

/** The only code in the site that posts to /api/_site/events. */
function post(name: string, props: EventData): void {
  const body = JSON.stringify({
    name,
    path: window.location.pathname,
    props,
    sid: "", // aggregate mode: an anonymous count
  });

  try {
    void fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {
      /* measurement never blocks the page */
    });
  } catch {
    /* measurement never blocks the page */
  }
}

/**
 * Report an event once, at the moment it happens.
 * Also sends it to the analytics platforms the page loads.
 */
export function trackEvent(name: string, props: EventData = {}): void {
  if (typeof window === "undefined") return;

  // page_view, once per page load, before the first event.
  if (!pageViewSent) {
    pageViewSent = true;
    post("page_view", pageViewProps());
  }

  post(name, props);

  // The platforms the page loads (GA4, Plausible). Unknown names are skipped
  // there; the Worker keeps every event.
  trackVendorEvent(name as VendorEventName, props);
}
