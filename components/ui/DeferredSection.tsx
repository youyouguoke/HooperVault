"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { whenLeaderboardReady } from "@/lib/leaderboard-client";

/**
 * Defers mounting (and therefore JS chunk download / API calls) of
 * below-the-fold sections until the hero has finished loading.
 *
 * Reveal triggers, first one wins:
 *  1. the shared leaderboard request has settled (hero card data landed),
 *  2. maxDelay ms after mount + one idle window (failsafe for slow networks),
 *  3. the user scrolls within rootMargin of the placeholder.
 */
export function DeferredSection({
  children,
  minHeight = 200,
  maxDelay = 2000,
  rootMargin = "800px",
}: {
  children: ReactNode;
  minHeight?: number;
  maxDelay?: number;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    let done = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let observer: IntersectionObserver | null = null;

    const reveal = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      observer?.disconnect();
      setShow(true);
    };

    // 1) hero data landed
    whenLeaderboardReady().then(reveal).catch(reveal);

    // 2) failsafe: shortly after load, in an idle window
    timers.push(
      setTimeout(() => {
        const ric = (window as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void })
          .requestIdleCallback;
        if (ric) ric(reveal, { timeout: 800 });
        else reveal();
      }, maxDelay)
    );

    // 3) user scrolls toward it
    const el = ref.current;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) reveal();
        },
        { rootMargin }
      );
      observer.observe(el);
    }

    return () => {
      done = true;
      timers.forEach(clearTimeout);
      observer?.disconnect();
    };
  }, [show, maxDelay, rootMargin]);

  return (
    <div ref={ref}>
      {show ? children : <div style={{ minHeight }} aria-hidden />}
    </div>
  );
}
