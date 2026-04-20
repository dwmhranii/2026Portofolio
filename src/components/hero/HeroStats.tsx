"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/portfolio";

function StatItem({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-1 flex-1 px-4 py-5
        border-r border-[var(--gold-border)] last:border-r-0
        transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      <span
        className="font-mono font-bold text-[var(--gold)]"
        style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)" }}
      >
        {value}
      </span>
      <span className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-[var(--text-muted)] text-center whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export function HeroStats() {
  return (
    <div
      className="mt-16 flex items-center justify-between
        border border-[var(--gold-border)] rounded-[3px]
        bg-[rgba(20,24,32,0.6)] backdrop-blur-sm
        w-full divide-x-0"
      style={{ animation: "fadeUp 0.9s 0.75s ease both" }}
    >
      {stats.map((stat, i) => (
        <StatItem
          key={stat.label}
          value={stat.value}
          label={stat.label}
          delay={i * 120}
        />
      ))}
    </div>
  );
}
