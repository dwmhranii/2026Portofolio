"use client";

import { profile } from "@/data/portfolio";

export function HeroBadge() {
  return (
    <div
      className="inline-flex items-center gap-2 px-5 py-2 rounded-full
        border border-gold-border bg-gold-glow mb-10
        font-mono text-xs tracking-[0.15em] uppercase text-[var(--gold)]"
      style={{
        animation: "fadeDown 0.8s ease both",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Pulse dot */}
      <span
        className="w-[6px] h-[6px] rounded-full bg-[var(--gold)] shrink-0"
        style={{ animation: "pulseGold 2s ease-in-out infinite" }}
      />
      {profile.available ? "Available for opportunities" : "Currently unavailable"}
    </div>
  );
}
