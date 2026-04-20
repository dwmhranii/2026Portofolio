"use client";

import { useTypewriter } from "@/hooks/useTypewriter";
import { profile } from "@/data/portfolio";

export function HeroTypewriter() {
  const { displayed } = useTypewriter({
    words: profile.taglineLines,
    typeSpeed: 75,
    deleteSpeed: 40,
    pauseMs: 2200,
  });

  return (
    <div
      className="mb-8 h-7 flex items-center justify-center gap-0"
      style={{ animation: "fadeUp 0.9s 0.3s ease both" }}
    >
      <span
        className="font-mono text-sm md:text-base tracking-[0.28em] uppercase"
        style={{ color: "var(--text-muted)" }}
      >
        {displayed}
      </span>
      <span
        className="cursor-blink ml-[2px] font-mono text-sm md:text-base"
        style={{ color: "var(--gold)" }}
      >
        _
      </span>
    </div>
  );
}
