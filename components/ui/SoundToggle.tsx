"use client";

import { useEffect, useState } from "react";
import { isSoundMuted, setSoundMuted } from "@/lib/sound";

interface SoundToggleProps {
  onLabel?: string;
  offLabel?: string;
}

export default function SoundToggle({ onLabel = "Sound on", offLabel = "Sound off" }: SoundToggleProps) {
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    setMuted(isSoundMuted());
  }, []);

  return (
    <button
      type="button"
      aria-label={muted ? offLabel : onLabel}
      title={muted ? offLabel : onLabel}
      onClick={() => {
        const next = !muted;
        setSoundMuted(next);
        setMuted(next);
      }}
      className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1.5 text-sm leading-none text-white/80 backdrop-blur transition-colors hover:border-[#F2CA50]/50 hover:text-[#F2CA50]"
    >
      {muted ? "\u{1F507}" : "\u{1F50A}"}
    </button>
  );
}
