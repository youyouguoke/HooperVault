"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/site-events";

/**
 * Hero CTA button with click tracking, through the single site-events
 * helper. Client wrapper so server pages (home en/zh) can attach onClick
 * analytics without becoming client components.
 */
export function HeroCta({
  href,
  variant,
  cta,
  lang,
  children,
}: {
  href: string;
  variant: "primary" | "secondary" | "outline";
  cta: "start_building" | "explore_hoopers" | "explore_builds";
  lang: "en" | "zh-CN" | "fr" | "de" | "es";
  children: ReactNode;
}) {
  return (
    <Button asChild href={href} variant={variant} size="xl">
      <span
        className="flex items-center gap-2"
        onClick={() => trackEvent("hero_cta_click", { cta, lang })}
      >
        {children}
      </span>
    </Button>
  );
}
