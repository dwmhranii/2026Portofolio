"use client";

import { useState } from "react";
import type { Experience } from "@/data/portfolio";

const TYPE_LABEL: Record<Experience["type"], string> = {
  "full-time": "Full Time",
  internship: "Internship",
  freelance: "Freelance",
  training: "Training",
  virtual: "Virtual",
};

const TYPE_COLOR: Record<Experience["type"], string> = {
  "full-time": "#34d399",
  internship: "#4fc3f7",
  freelance: "#a78bfa",
  training: "var(--gold)",
  virtual: "#fb923c",
};

interface ExperienceCardProps {
  exp: Experience;
  index: number;
  isLast: boolean;
}

export function ExperienceCard({ exp, index, isLast }: ExperienceCardProps) {
  const [expanded, setExpanded] = useState(index === 0);
  const accent = TYPE_COLOR[exp.type];

  return (
    <div data-reveal className="relative flex gap-6">
      {/* Timeline column */}
      <div className="flex flex-col items-center shrink-0 w-8">
        {/* Dot */}
        <div
          className="relative z-10 w-3 h-3 rounded-full shrink-0 mt-1.5"
          style={{
            background: accent,
            boxShadow: `0 0 14px ${accent}80`,
          }}
        />
        {/* Connector */}
        {!isLast && (
          <div
            className="flex-1 w-px mt-2"
            style={{
              background:
                "linear-gradient(180deg, var(--gold-border), transparent)",
              minHeight: "60px",
            }}
          />
        )}
      </div>

      {/* Card */}
      <div
        className="flex-1 mb-10 rounded-[3px] overflow-hidden transition-all duration-400"
        style={{
          background: expanded ? "rgba(20,24,32,0.95)" : "var(--dark-card)",
          border: `0.5px solid ${expanded ? accent + "60" : "var(--gold-border)"}`,
          clipPath:
            "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)",
        }}
      >
        {/* Card header — clickable */}
        <button
          suppressHydrationWarning
          className="w-full text-left p-5 flex items-start justify-between gap-4 group"
          onClick={() => setExpanded((p) => !p)}
          aria-expanded={expanded}
        >
          <div className="flex-1 min-w-0">
            {/* Date */}
            <p
              className="font-mono text-[0.65rem] tracking-[0.14em] uppercase mb-1.5"
              style={{ color: accent }}
            >
              {exp.period}
            </p>

            {/* Role */}
            <h3
              className="font-display font-bold leading-tight mb-1"
              style={{
                fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                color: "var(--text)",
              }}
            >
              {exp.role}
            </h3>

            {/* Company */}
            <p
              className="font-mono text-[0.75rem] tracking-wide"
              style={{ color: "var(--text-muted)" }}
            >
              {exp.company}
              <span
                className="ml-2 opacity-60"
                style={{ color: "var(--text-muted)" }}
              >
                · {exp.location}
              </span>
            </p>
          </div>

          {/* Type badge + expand icon */}
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span
              className="font-mono text-[0.58rem] uppercase tracking-[0.1em] px-2.5 py-1 rounded-[3px] whitespace-nowrap"
              style={{
                background: `${accent}15`,
                border: `0.5px solid ${accent}40`,
                color: accent,
              }}
            >
              {TYPE_LABEL[exp.type]}
            </span>

            {/* Chevron */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                color: "var(--text-muted)",
                transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </button>

        {/* Expanded content */}
        <div
          style={{
            maxHeight: expanded ? "400px" : "0",
            overflow: "hidden",
            transition: "max-height 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <div
            style={{
              padding: "0 1.25rem 1.25rem",
              borderTop: `0.5px solid ${accent}25`,
            }}
          >
            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-4 pb-4">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[0.62rem] uppercase tracking-[0.08em] px-2.5 py-1 rounded-[3px]"
                  style={{
                    background: "rgba(201,168,76,0.06)",
                    border: "0.5px solid var(--gold-border)",
                    color: "var(--gold)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-2">
              {exp.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="mt-[7px] w-1 h-1 rounded-full shrink-0"
                    style={{ background: accent }}
                  />
                  <span
                    className="font-body text-[0.85rem] leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {h}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
