/**
 * Shared homepage leaderboard fetch.
 *
 * Three homepage components (HeroFeaturedHooper, TopHoopersToday,
 * FeaturedHoopers) each used to fire their own /api/hoopers request after
 * hydration. This module dedups them into a single request that starts as
 * soon as any of those chunks is evaluated (before React effects run), so
 * the real top-1 card and podium paint one API round-trip earlier.
 *
 * The response is browser-cached for 60s by the API's Cache-Control, so
 * navigations back to the homepage within a minute are free.
 */

type HooperRow = Record<string, unknown>;

let inflight: Promise<HooperRow[]> | null = null;

function start(): Promise<HooperRow[]> {
  if (!inflight) {
    inflight = fetch("/api/hoopers?limit=16")
      .then((res) => (res.ok ? res.json() : { hoopers: [] }))
      .then((data: { hoopers?: HooperRow[] }) => data.hoopers ?? [])
      .catch(() => [] as HooperRow[]);
  }
  return inflight;
}

/** Fire-and-forget warm-up on the client; runs at chunk evaluation time. */
if (typeof window !== "undefined") {
  start();
}

/** Returns the top `limit` hoopers from the shared single request. */
export async function getTopHoopers<T>(limit: number): Promise<T[]> {
  const all = await start();
  return all.slice(0, limit) as T[];
}

/** Resolves when the shared leaderboard request has settled (data or error). */
export function whenLeaderboardReady(): Promise<HooperRow[]> {
  return start();
}
