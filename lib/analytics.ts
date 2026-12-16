/**
 * HooperVault Analytics Event Tracking
 *
 * Dual-track: GA4 (gtag) + Plausible (custom events)
 * All calls are non-blocking and fire-and-forget.
 * Safe to call from any client component.
 */

type EventName =
  | "homepage_view"
  | "hero_cta_click"
  | "featured_hooper_click"
  | "top_hooper_click"
  | "game_choice_click"
  | "mode_view"
  | "start_build"
  | "position_select"
  | "select_mode"
  | "select_team"
  | "draft_round"
  | "draft_complete"
  | "simulation_start"
  | "simulation_complete"
  | "result_view"
  | "legacy_view"
  | "leaderboard_view"
  | "rebuild_start"
  | "share_click"
  | "share_success"
  | "replay_click"
  | "challenge_start"
  | "challenge_submit"
  | "build_guide_view"
  | "archetype_view"
  | "build_use_click"
  | "builder_preset_loaded"
  | "archetype_build_click"
  | "builder_target_loaded"
  | "archetype_target_result"
  | "hero_demo_spin"
  | "hero_demo_steal";

type EventData = Record<string, string | number | boolean | undefined>;

/** Local declaration of the Microsoft Clarity stub the page loads in production. */
// Must match the declaration in components/analytics/AnalyticsTags.tsx exactly:
// both files merge into the same Window interface, and mismatched property
// types fail the build.
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

/**
 * Track a gameplay or engagement event.
 * Sends to both GA4 and Plausible in parallel.
 *
 * Events fired before the analytics scripts finish loading are queued and
 * retried per-provider, so mount-time events (homepage_view, mode_view) are
 * not dropped when only one of gtag/plausible has loaded yet.
 */
interface PendingItem {
  name: EventName;
  data?: EventData;
  gtagSent: boolean;
  plausibleSent: boolean;
}

const pendingQueue: PendingItem[] = [];
let flushInterval: ReturnType<typeof setInterval> | null = null;
let flushStopTimer: ReturnType<typeof setTimeout> | null = null;

function gtagReady(): boolean {
  return typeof window !== "undefined" && typeof (window as any).gtag === "function";
}

function plausibleReady(): boolean {
  return typeof window !== "undefined" && typeof (window as any).plausible === "function";
}

/** Attempt delivery on both providers; mutates item's sent flags. */
function deliver(item: PendingItem): void {
  if (!item.gtagSent && gtagReady()) {
    try {
      (window as any).gtag("event", item.name, item.data);
    } catch {
      // swallow
    }
    item.gtagSent = true;
  }
  if (!item.plausibleSent && plausibleReady()) {
    try {
      (window as any).plausible(item.name, { props: item.data });
    } catch {
      // swallow
    }
    item.plausibleSent = true;
  }
}

function flushQueue(): void {
  if (!gtagReady() && !plausibleReady()) return;
  for (let i = pendingQueue.length - 1; i >= 0; i--) {
    deliver(pendingQueue[i]);
    if (pendingQueue[i].gtagSent && pendingQueue[i].plausibleSent) {
      pendingQueue.splice(i, 1);
    }
  }
  if (pendingQueue.length === 0 && flushInterval) {
    clearInterval(flushInterval);
    flushInterval = null;
    if (flushStopTimer) {
      clearTimeout(flushStopTimer);
      flushStopTimer = null;
    }
  }
}

export function trackEvent(name: EventName, data?: EventData): void {
  if (typeof window === "undefined") return;

  // Clarity: the event, then the funnel step it belongs to, so the owner can
  // open the recordings of one step.
  try {
    window.clarity?.("event", name);
    window.clarity?.("set", "funnel_step", name);
  } catch {
    // swallow
  }

  const item: PendingItem = { name, data, gtagSent: false, plausibleSent: false };
  deliver(item);

  if (item.gtagSent && item.plausibleSent) return;

  pendingQueue.push(item);

  if (!flushInterval) {
    flushInterval = setInterval(flushQueue, 1000);
    flushStopTimer = setTimeout(() => {
      // Give up after 30s — drop the queue and stop polling.
      pendingQueue.length = 0;
      if (flushInterval) {
        clearInterval(flushInterval);
        flushInterval = null;
      }
    }, 30_000);
  }
}
