// src/components/skills/SkillCard.tsx
"use client";

import { useState } from "react";
import type { Skill } from "@/data/portfolio";

const CATEGORY_COLORS: Record<Skill["category"], string> = {
  backend:  "rgba(79,195,247,0.12)",
  cloud:    "rgba(201,168,76,0.12)",
  ai:       "rgba(167,139,250,0.12)",
  frontend: "rgba(52,211,153,0.12)",
  database: "rgba(251,146,60,0.12)",
  other:    "rgba(148,163,184,0.12)",
};

const CATEGORY_ACCENT: Record<Skill["category"], string> = {
  backend:  "#4fc3f7",
  cloud:    "var(--gold)",
  ai:       "#a78bfa",
  frontend: "#34d399",
  database: "#fb923c",
  other:    "#94a3b8",
};

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const [hovered, setHovered] = useState(false);
  const accent = CATEGORY_ACCENT[skill.category];
  const bgHover = CATEGORY_COLORS[skill.category];

  return (
    <div
      data-reveal
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? bgHover : "var(--dark-card)",
        border: `0.5px solid ${hovered ? accent : "var(--gold-border)"}`,
        transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 12px 40px ${bgHover}` : "none",
        transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        clipPath:
          "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
        cursor: "default",
        padding: "1.4rem 1.1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.5rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "20%",
          right: "20%",
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Icon */}
      <span
        style={{
          fontSize: "1.8rem",
          lineHeight: 1,
          filter: hovered ? "none" : "grayscale(20%)",
          transition: "filter 0.3s ease",
        }}
        role="img"
        aria-hidden="true"
      >
        {skill.icon}
      </span>

      {/* Name */}
      <span
        className="font-display font-bold"
        style={{
          fontSize: "0.88rem",
          color: hovered ? accent : "var(--text)",
          transition: "color 0.3s ease",
          letterSpacing: "0.02em",
        }}
      >
        {skill.name}
      </span>

      {/* Sub label */}
      <span
        className="font-mono"
        style={{
          fontSize: "0.63rem",
          color: "var(--text-muted)",
          letterSpacing: "0.08em",
          lineHeight: 1.4,
        }}
      >
        {skill.sub}
      </span>

      {/* Category badge */}
      <span
        className="font-mono"
        style={{
          marginTop: "0.25rem",
          fontSize: "0.58rem",
          padding: "0.15rem 0.6rem",
          borderRadius: "99px",
          border: `0.5px solid ${accent}40`,
          color: accent,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          background: `${accent}10`,
        }}
      >
        {skill.category}
      </span>
    </div>
  );
}
