"use client";

import { useState } from "react";
import type { Project, ProjectDomain } from "@/data/portfolio";

export const DOMAIN_META: Record<ProjectDomain, { label: string; color: string; icon: string }> = {
  mobile: { label: "Mobile", color: "#34d399", icon: "📱" },
  iot:    { label: "IoT",    color: "#fb923c", icon: "📡" },
  web:    { label: "Web",    color: "#4fc3f7", icon: "🌐" },
  ml:     { label: "ML",     color: "#a78bfa", icon: "🧠" },
  ai:     { label: "AI",     color: "#f472b6", icon: "✨" },
};

const TYPE_META: Record<Project["type"], { label: string; color: string }> = {
  capstone:   { label: "Capstone",   color: "#34d399" },
  thesis:     { label: "Thesis",     color: "#a78bfa" },
  personal:   { label: "Personal",   color: "#4fc3f7" },
  internship: { label: "Internship", color: "#fb923c" },
};

/* icon shown inside Show More button — hints at what's inside modal */
function ContentHintIcon({ project }: { project: Project }) {
  if (project.sourceAccess === "public") {
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    );
  }
  if (project.liveUrl) {
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    );
  }
  if (project.media) {
    const firstMedia = Array.isArray(project.media)
      ? project.media[0]
      : project.media;

    if (firstMedia.kind === "video") {
      return (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none"/>
        </svg>
      );
    }
    return (
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
    );
  }
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 16v-4M12 8h.01"/>
    </svg>
  );
}

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onOpen: (project: Project) => void;  
}

export function ProjectCard({ project, featured = false, onOpen }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  const typeMeta = TYPE_META[project.type];
  const primaryDomain = DOMAIN_META[project.domains[0]];
  const accent = primaryDomain.color;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(20,24,32,0.98)" : "var(--dark-card)",
        border: `0.5px solid ${hovered ? accent + "70" : "var(--gold-border)"}`,
        transform: hovered ? "translateY(-7px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.5), 0 0 0 0.5px ${accent}30 inset`
          : "none",
        transition: "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        clipPath: featured
          ? "polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,22px 100%,0 calc(100% - 22px))"
          : "polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))",
        padding: featured ? "1.8rem" : "1.4rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.65rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Shimmer top line on hover */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: `linear-gradient(90deg,transparent,${accent},transparent)`,
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.35s ease",
      }} />

      {/* Glow orb on hover */}
      <div style={{
        position: "absolute", top: "-60px", right: "-60px",
        width: "180px", height: "180px", borderRadius: "50%",
        background: `radial-gradient(circle,${accent}12 0%,transparent 70%)`,
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.4s ease",
        pointerEvents: "none",
      }} />

      {/* Row 1: number + year + type badge */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:"8px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <span style={{
            fontFamily:"var(--font-space-mono)", fontSize:"0.65rem",
            color: hovered ? accent : "rgba(201,168,76,0.35)",
            letterSpacing:"0.1em", transition:"color 0.3s ease",
          }}>
            {project.number} /
          </span>
          <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:"var(--text-muted)" }}>
            {project.year}
          </span>
        </div>
        <span style={{
          fontFamily:"var(--font-space-mono)", fontSize:"0.55rem",
          letterSpacing:"0.1em", textTransform:"uppercase",
          padding:"3px 10px", borderRadius:"3px",
          background:`${typeMeta.color}15`,
          border:`0.5px solid ${typeMeta.color}40`,
          color: typeMeta.color,
        }}>
          {typeMeta.label}
        </span>
      </div>

      {/* Row 2: domain badges */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:"5px" }}>
        {project.domains.map(d => {
          const dm = DOMAIN_META[d];
          return (
            <span key={d} style={{
              display:"inline-flex", alignItems:"center", gap:"4px",
              fontFamily:"var(--font-space-mono)", fontSize:"0.58rem",
              letterSpacing:"0.08em", textTransform:"uppercase",
              padding:"3px 8px", borderRadius:"3px",
              background:`${dm.color}10`, border:`0.5px solid ${dm.color}35`,
              color: dm.color,
            }}>
              {dm.icon} {dm.label}
            </span>
          );
        })}
      </div>

      {/* Project name */}
      <h3 style={{
        fontFamily:"var(--font-syne)", fontWeight:800,
        fontSize: featured ? "clamp(1.3rem,2.5vw,1.6rem)" : "1.05rem",
        lineHeight: 1.15,
        color: hovered ? "#fff" : "var(--text)",
        transition: "color 0.3s ease",
      }}>
        {project.name}
      </h3>

      {/* Highlight metric */}
      {project.highlight && (
        <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
          <div style={{ width:"3px", height:"3px", borderRadius:"50%", background:accent, flexShrink:0 }} />
          <span style={{
            fontFamily:"var(--font-space-mono)", fontSize:"0.65rem",
            color:accent, letterSpacing:"0.06em",
          }}>
            {project.highlight}
          </span>
        </div>
      )}

      {/* Description */}
      <p style={{
        fontFamily:"var(--font-syne)", fontSize:"0.84rem",
        lineHeight:1.75, color:"var(--text-muted)", flex:1,
      }}>
        {project.description}
      </p>

      {/* Stack tags */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:"5px", paddingTop:"2px" }}>
        {project.stack.map(tech => (
          <span key={tech} style={{
            fontFamily:"var(--font-space-mono)", fontSize:"0.6rem",
            letterSpacing:"0.06em", textTransform:"uppercase",
            padding:"3px 8px", borderRadius:"3px",
            background:"rgba(79,195,247,0.07)",
            border:"0.5px solid rgba(79,195,247,0.2)",
            color:"#4fc3f7",
          }}>
            {tech}
          </span>
        ))}
      </div>

      {/* ── Show More button — always rendered ── */}
      <button
        suppressHydrationWarning
        onClick={() => onOpen(project)}
        style={{
          display:"inline-flex", alignItems:"center", gap:"7px",
          alignSelf:"flex-start",
          fontFamily:"var(--font-space-mono)", fontSize:"0.62rem",
          letterSpacing:"0.1em", textTransform:"uppercase",
          padding:"7px 14px", borderRadius:"3px",
          background: hovered ? `${accent}12` : "transparent",
          border:`0.5px solid ${hovered ? accent + "60" : "var(--gold-border)"}`,
          color: hovered ? accent : "var(--text-muted)",
          cursor:"pointer",
          transition:"all 0.3s ease",
          marginTop:"4px",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.background = `${accent}18`;
          el.style.borderColor = `${accent}70`;
          el.style.color = accent;
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.background = hovered ? `${accent}12` : "transparent";
          el.style.borderColor = hovered ? `${accent}60` : "var(--gold-border)";
          el.style.color = hovered ? accent : "var(--text-muted)";
        }}
      >
        <ContentHintIcon project={project} />
        Show More
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  );
}
