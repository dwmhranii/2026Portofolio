"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeader } from "@/components/shared/SectionHeader";

const EDUCATION = [
  {
    period: "Aug 2022 — Jul 2025",
    degree: "D3 Teknologi Informasi",
    institution: "Politeknik Negeri Madiun",
    location: "Kota Madiun",
    gpa: "3.58 / 4.00",
    color: "#c9a84c",      // gold — formal degree
    icon: "🎓",
    type: "Diploma",
    courses: [
      "Cloud Computing",
      "Keamanan Jaringan",
      "Sistem Operasi",
      "Pemrograman Web",
      "Basis Data",
      "Data Science",
      "Machine Learning",
    ],
    highlights: [
      "GPA 3.58 / 4.00",
      "Proyek akhir: sistem rekomendasi apotek berbasis PHP & HTML (akurasi +10–15%)",
      "Aktif berorganisasi di HIMATIF sebagai Sekretaris Divisi Sosma",
    ],
  },
  {
    period: "Sep 2024 — Jan 2025",
    degree: "Cloud Computing Learning Path",
    institution: "Bangkit Academy by Google, GoTo & Traveloka",
    location: "Remote",
    gpa: "Distinction Graduate",
    color: "#34d399",      // green — achievement
    icon: "☁️",
    type: "Vocational Training",
    courses: [
      "Cloud Architecture",
      "Google Cloud Platform",
      "DevOps & CI/CD",
      "Application Deployment",
      "Capstone Project",
    ],
    highlights: [
      "Lulus dengan predikat Distinction Graduate",
      "Capstone lintas disiplin: Cloud × ML × Mobile",
      "Menguasai GCP, DevOps, dan Application Deployment",
    ],
  },
] as const;

const ORGS = [
  {
    period: "Feb 2023 — Dec 2023",
    role: "Sekretaris Divisi Sosma",
    org: "HIMATIF — Himpunan Mahasiswa Teknologi Informasi",
    location: "Politeknik Negeri Madiun",
    highlights: [
      "Memastikan minimal 1 sesi divisi per bulan — sukses rate 70–80%",
      "Peningkatan efisiensi komunikasi dan umpan balik divisi 10–20%",
    ],
  },
] as const;

export function Education() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <SectionWrapper id="education">
      {/* Section header — big title same style as others */}
      <div data-reveal>
        <SectionHeader
          label="Academic Background"
          titlePlain="Education &"
          titleGold="Training"
          subtitle="Latar belakang pendidikan formal dan pelatihan intensif yang membentuk keahlianku."
        />
      </div>

      {/* ── Education cards ── */}
      <div data-reveal className="flex flex-col gap-6 mb-16 max-w-[850px] mx-auto w-full">
        {EDUCATION.map((edu, i) => {
          const isExpanded = expanded === i;
          return (
            <div
              key={edu.institution}
              onClick={() => setExpanded(isExpanded ? null : i)}
              style={{
                background: isExpanded ? "rgba(20,24,32,0.98)" : "var(--dark-card)",
                border: `0.5px solid ${isExpanded ? edu.color + "60" : "var(--gold-border)"}`,
                borderRadius: "4px",
                padding: "0",
                cursor: "pointer",
                transition: "all 0.35s ease",
                clipPath: "polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%)",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={e => {
                if (!isExpanded) {
                  (e.currentTarget as HTMLDivElement).style.borderColor = edu.color + "45";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                }
              }}
              onMouseLeave={e => {
                if (!isExpanded) {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--gold-border)";
                  (e.currentTarget as HTMLDivElement).style.transform = "none";
                }
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: `linear-gradient(90deg, ${edu.color}, transparent)`,
                opacity: isExpanded ? 1 : 0.4,
                transition: "opacity 0.35s ease",
              }} />

              {/* Card header — always visible */}
              <div style={{ padding: "22px 22px 18px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                  <div style={{ flex: 1 }}>
                    {/* Period + type badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.62rem", color: edu.color, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                        {edu.period}
                      </span>
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "2px 8px", borderRadius: "3px", background: `${edu.color}15`, border: `0.5px solid ${edu.color}40`, color: edu.color }}>
                        {edu.type}
                      </span>
                    </div>

                    {/* Degree title */}
                    <h3 style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "1.05rem", lineHeight: 1.2, color: "var(--text)", marginBottom: "6px" }}>
                      {edu.degree}
                    </h3>

                    {/* Institution */}
                    <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.04em" }}>
                      {edu.institution}
                      <span style={{ opacity: 0.5 }}> · {edu.location}</span>
                    </p>
                  </div>

                  {/* Icon + chevron */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", background: `${edu.color}10`, border: `0.5px solid ${edu.color}30` }}>
                      {edu.icon}
                    </div>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={edu.color} strokeWidth="2" style={{ transition: "transform 0.3s ease", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", opacity: 0.7 }}>
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                </div>

                {/* GPA pill — always visible */}
                <div style={{ marginTop: "14px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "var(--font-space-mono)", fontSize: "0.68rem", letterSpacing: "0.08em", padding: "5px 12px", borderRadius: "99px", background: `${edu.color}12`, border: `0.5px solid ${edu.color}35`, color: edu.color }}>
                    <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: edu.color, boxShadow: `0 0 6px ${edu.color}` }} />
                    {edu.gpa}
                  </span>
                </div>
              </div>

              {/* Expandable detail */}
              <div style={{ maxHeight: isExpanded ? "400px" : "0", overflow: "hidden", transition: "max-height 0.45s cubic-bezier(0.4,0,0.2,1)" }}>
                <div style={{ padding: "0 22px 22px", borderTop: `0.5px solid ${edu.color}20` }}>
                  {/* Highlights */}
                  <div style={{ paddingTop: "16px", marginBottom: "16px" }}>
                    <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.6rem", color: edu.color, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "10px" }}>
                      Highlights
                    </p>
                    <ul style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                      {edu.highlights.map(h => (
                        <li key={h} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontFamily: "var(--font-syne)", fontSize: "0.83rem", lineHeight: 1.65, color: "var(--text-muted)" }}>
                          <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: edu.color, flexShrink: 0, marginTop: "9px" }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevant courses */}
                  <div>
                    <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.6rem", color: edu.color, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "10px" }}>
                      Mata Kuliah Relevan
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {edu.courses.map(c => (
                        <span key={c} style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.62rem", letterSpacing: "0.06em", padding: "4px 10px", borderRadius: "3px", background: `${edu.color}08`, border: `0.5px solid ${edu.color}25`, color: edu.color }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Organisational Experience ── */}
      <div data-reveal>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
          <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.62rem", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
            Organisational Experience
          </span>
          <div style={{ flex: 1, height: "0.5px", background: "linear-gradient(90deg,var(--gold-border),transparent)" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {ORGS.map(org => (
            <div
              key={org.org}
              style={{ padding: "18px 20px", background: "var(--dark-card)", border: "0.5px solid var(--gold-border)", borderRadius: "3px", clipPath: "polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)", transition: "all 0.3s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.45)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(201,168,76,0.03)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--gold-border)"; (e.currentTarget as HTMLDivElement).style.background = "var(--dark-card)"; }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <div>
                  <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.62rem", color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "6px" }}>
                    {org.period}
                  </p>
                  <h4 style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "0.95rem", color: "var(--text)", marginBottom: "3px" }}>
                    {org.role}
                  </h4>
                  <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                    {org.org} · {org.location}
                  </p>
                </div>
                <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "3px", background: "rgba(201,168,76,0.08)", border: "0.5px solid rgba(201,168,76,0.25)", color: "var(--gold)", whiteSpace: "nowrap" }}>
                  Organization
                </span>
              </div>

              <ul style={{ display: "flex", flexDirection: "column", gap: "5px", marginTop: "12px" }}>
                {org.highlights.map(h => (
                  <li key={h} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontFamily: "var(--font-syne)", fontSize: "0.82rem", lineHeight: 1.65, color: "var(--text-muted)" }}>
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--gold)", flexShrink: 0, marginTop: "9px" }} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
