"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SkillCard } from "./SkillCard";
import { skills, certifications, type Skill } from "@/data/portfolio";

type Category = Skill["category"] | "all";

const FILTERS: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Backend", value: "backend" },
  { label: "Cloud", value: "cloud" },
  { label: "AI / ML", value: "ai" },
  { label: "Frontend", value: "frontend" },
  { label: "Database", value: "database" },
];

export function Skills() {
  const [active, setActive] = useState<Category>("all");

  const filtered =
    active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <SectionWrapper id="skills">
      {/* Header */}
      <div data-reveal>
        <SectionHeader
          label="Tech Stack"
          titlePlain="Skills &"
          titleGold="Expertise"
          subtitle="Teknologi yang aku kuasai — dari backend systems hingga cloud-native dan AI."
        />
      </div>

      {/* Filter tabs */}
      <div
        data-reveal
        className="flex flex-wrap gap-2 mb-10"
        role="tablist"
        aria-label="Filter skills by category"
      >
        {FILTERS.map((f) => {
          const isActive = active === f.value;
          return (
            <button
              suppressHydrationWarning
              key={f.value}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f.value)}
              className="font-mono text-[0.68rem] tracking-[0.12em] uppercase px-4 py-2 rounded-[3px] transition-all duration-300"
              style={{
                background: isActive ? "var(--gold-glow)" : "transparent",
                border: `0.5px solid ${isActive ? "var(--gold)" : "var(--gold-border)"}`,
                color: isActive ? "var(--gold)" : "var(--text-muted)",
                transform: isActive ? "none" : "none",
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Skills grid */}
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))",
        }}
      >
        {filtered.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>

      {/* Certifications */}
      <div data-reveal className="mt-20">
        <div className="flex items-center gap-4 mb-8">
          <span
            className="font-mono text-[0.68rem] tracking-[0.22em] uppercase"
            style={{ color: "var(--gold)" }}
          >
            Certifications & Training
          </span>
          <div
            className="flex-1 h-px"
            style={{
              background: "linear-gradient(90deg, var(--gold-border), transparent)",
            }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {certifications.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function CertCard({
  cert,
}: {
  cert: (typeof certifications)[number];
}) {
  const isDistinction = cert.badge === "Distinction Graduate";
  const accentColor   = isDistinction ? "var(--gold)" : "#4fc3f7";
  const hasLink       = cert.driveUrl && !cert.driveUrl.includes("GANTI_");

  return (
    <div
      className="flex flex-col gap-0 rounded-[3px] transition-all duration-300 overflow-hidden"
      style={{
        background: "var(--dark-card)",
        border: "0.5px solid var(--gold-border)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = isDistinction
          ? "rgba(201,168,76,0.5)"
          : "rgba(79,195,247,0.35)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(20,24,32,0.98)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--gold-border)";
        (e.currentTarget as HTMLDivElement).style.background = "var(--dark-card)";
      }}
    >
      {/* Main row */}
      <div className="flex items-center gap-4 p-4">
        {/* Year badge */}
        <div
          className="shrink-0 w-12 h-12 rounded-[3px] flex items-center justify-center font-mono font-bold text-[0.7rem]"
          style={{
            background: isDistinction ? "var(--gold-glow)" : "rgba(79,195,247,0.08)",
            border: `0.5px solid ${isDistinction ? "var(--gold-border)" : "rgba(79,195,247,0.2)"}`,
            color: accentColor,
          }}
        >
          {cert.year}
        </div>

        <div className="flex-1 min-w-0">
          <p
            className="font-display font-semibold text-[0.85rem]"
            style={{ color: "var(--text)", lineHeight: 1.3 }}
          >
            {cert.title}
          </p>
          <p
            className="font-mono text-[0.65rem] tracking-wide mt-1"
            style={{ color: "var(--text-muted)" }}
          >
            {cert.issuer}
          </p>
        </div>

        {/* Badge */}
        <span
          className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.1em] px-2.5 py-1 rounded-[3px]"
          style={{
            background: isDistinction ? "rgba(201,168,76,0.12)" : "rgba(148,163,184,0.08)",
            border: `0.5px solid ${isDistinction ? "rgba(201,168,76,0.4)" : "rgba(148,163,184,0.2)"}`,
            color: isDistinction ? "var(--gold)" : "var(--text-muted)",
          }}
        >
          {cert.badge}
        </span>
      </div>

      {/* View Certificate button */}
      <div
        style={{
          borderTop: `0.5px solid ${isDistinction ? "rgba(201,168,76,0.12)" : "rgba(255,255,255,0.05)"}`,
          padding: "0",
        }}
      >
        {hasLink ? (
          <a
            href={cert.driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-4 py-2.5 transition-all duration-300 group/btn"
            style={{
              textDecoration: "none",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                isDistinction ? "rgba(201,168,76,0.06)" : "rgba(79,195,247,0.06)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            }}
          >
            <div className="flex items-center gap-2">
              {/* Google Drive icon */}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ color: accentColor, flexShrink: 0 }}>
                <path d="M12.75 2.25L22.5 18.75H3L12.75 2.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M3 18.75L8.25 9.75L13.5 18.75H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.5"/>
              </svg>
              <span
                className="font-mono text-[0.62rem] tracking-[0.1em] uppercase"
                style={{ color: accentColor, letterSpacing: "0.1em" }}
              >
                View Certificate
              </span>
            </div>
            <svg
              width="11" height="11" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2"
              style={{ color: accentColor, transition: "transform 0.2s ease" }}
              className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
            </svg>
          </a>
        ) : (
          <div
            className="flex items-center gap-2 px-4 py-2.5"
            style={{ opacity: 0.35 }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span
              className="font-mono text-[0.6rem] tracking-[0.1em] uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              Link belum diisi
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
