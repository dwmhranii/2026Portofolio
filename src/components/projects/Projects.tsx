"use client";

import { useState, useRef, useEffect, useLayoutEffect, useCallback } from "react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard, DOMAIN_META } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { projects, type Project, type ProjectDomain } from "@/data/portfolio";

type TabValue = "all" | ProjectDomain;

const TABS: { value: TabValue; label: string; icon: string; color: string }[] = [
  { value: "all",    label: "All Projects", icon: "◈",  color: "var(--gold)" },
  { value: "mobile", label: "Mobile",       icon: "📱", color: "#34d399"     },
  { value: "iot",    label: "IoT",          icon: "📡", color: "#fb923c"     },
  { value: "web",    label: "Web",          icon: "🌐", color: "#4fc3f7"     },
  { value: "ml",     label: "ML",           icon: "🧠", color: "#a78bfa"     },
  { value: "ai",     label: "AI",           icon: "✨", color: "#f472b6"     },
];

const DOMAIN_INFO: Record<ProjectDomain, { title: string; desc: string }> = {
  mobile: { title: "Mobile Development",      desc: "Aplikasi mobile cross-platform menggunakan Flutter. Fokus pada UI/UX responsif dan integrasi backend cloud." },
  iot:    { title: "Internet of Things",       desc: "Sistem embedded + sensor real-time terhubung ke cloud. Data akuisisi, monitoring, dan analisis otomatis." },
  web:    { title: "Web Development",          desc: "Fullstack web apps — RESTful API dengan Golang/PHP di backend, React.js + Tailwind di frontend." },
  ml:     { title: "Machine Learning",         desc: "Model klasifikasi dan prediksi menggunakan SVM, neural networks, dan TensorFlow untuk use-case nyata." },
  ai:     { title: "Artificial Intelligence",  desc: "Sistem AI end-to-end: image recognition, analisis data pertanian, dan integrasi AI ke aplikasi produksi." },
};

function getCount(tab: TabValue): number {
  if (tab === "all") return projects.length;
  return projects.filter(p => p.domains.includes(tab as ProjectDomain)).length;
}

/* ── Animated expand container ── */
function ExpandableGrid({
  children,
  show,
}: {
  children: React.ReactNode;
  show: boolean;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight]   = useState(0);
  const [visible, setVisible] = useState(false);

  // Measure BEFORE paint so height is correct on first open
  useLayoutEffect(() => {
    if (!innerRef.current) return;
    setHeight(innerRef.current.scrollHeight);
  }, [children]);

  // Also keep height fresh if content resizes (e.g. images load)
  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const ro = new ResizeObserver(() => {
      setHeight(inner.scrollHeight);
    });
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  // Two-frame trick: set height → next frame enable transition
  useEffect(() => {
    if (show) {
      // measure first, then trigger transition
      if (innerRef.current) setHeight(innerRef.current.scrollHeight);
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    } else {
      setVisible(false);
    }
  }, [show]);

  return (
    <div
      ref={outerRef}
      style={{
        overflow: "hidden",
        maxHeight: visible ? `${height + 40}px` : "0px",  // +40 breathing room
        opacity: visible ? 1 : 0,
        transition: visible
          ? "max-height 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease 0.05s"
          : "max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease",
      }}
    >
      <div ref={innerRef} style={{ paddingBottom: "8px" }}>
        {children}
      </div>
    </div>
  );
}

export function Projects() {
  const [activeTab, setActiveTab]       = useState<TabValue>("all");
  const [animKey, setAnimKey]           = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [showAll, setShowAll]           = useState(false);

  const indicatorRef = useRef<HTMLDivElement>(null);
  const tabsRef      = useRef<HTMLDivElement>(null);
  const expandBtnRef = useRef<HTMLButtonElement>(null);

  const INITIAL_COUNT = 3; // cards shown before "Show More"

  const filtered =
    activeTab === "all"
      ? projects
      : projects.filter(p => p.domains.includes(activeTab as ProjectDomain));

  const initialProjects = filtered.slice(0, INITIAL_COUNT);
  const hiddenProjects  = filtered.slice(INITIAL_COUNT);
  const hiddenCount     = hiddenProjects.length;
  const hasMore         = hiddenCount > 0;

  // Separate featured/secondary from each slice
  const initFeatured   = initialProjects.filter(p => p.featured);
  const initSecondary  = initialProjects.filter(p => !p.featured);
  const extraFeatured  = hiddenProjects.filter(p => p.featured);
  const extraSecondary = hiddenProjects.filter(p => !p.featured);

  // Animate sliding tab indicator
  const updateIndicator = useCallback(() => {
    const tabsEl      = tabsRef.current;
    const indicatorEl = indicatorRef.current;
    if (!tabsEl || !indicatorEl) return;
    const btn = tabsEl.querySelector<HTMLButtonElement>(`[data-tab="${activeTab}"]`);
    if (!btn) return;
    indicatorEl.style.width = `${btn.offsetWidth}px`;
    indicatorEl.style.left  = `${btn.offsetLeft}px`;
  }, [activeTab]);

  useEffect(() => { updateIndicator(); }, [updateIndicator]);

  const handleTab = (val: TabValue) => {
    setActiveTab(val);
    setAnimKey(k => k + 1);
    setShowAll(false);
  };

  const handleShowMore = () => {
    setShowAll(true);
  };

  const handleShowLess = () => {
    setShowAll(false);
    // smooth scroll back up to section start
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeTabMeta = TABS.find(t => t.value === activeTab)!;

  return (
    <SectionWrapper id="projects">
      <div data-reveal>
        <SectionHeader
          label="Featured Work"
          titlePlain="Selected"
          titleGold="Projects"
          subtitle="Eksplorasi berdasarkan domain teknologi — klik kategori untuk filter."
        />
      </div>

      {/* ── Tab bar ── */}
      <div data-reveal className="mb-10">
        <div
          ref={tabsRef}
          className="relative flex flex-wrap gap-1 p-1 rounded-[4px]"
          style={{
            background: "rgba(14,17,23,0.8)",
            border: "0.5px solid var(--gold-border)",
            width: "fit-content",
          }}
          role="tablist"
        >
          {/* Sliding indicator pill */}
          <div
            ref={indicatorRef}
            style={{
              position: "absolute",
              top: "4px", bottom: "4px",
              background: activeTab === "all" ? "rgba(201,168,76,0.12)" : `${activeTabMeta.color}18`,
              border: `0.5px solid ${activeTab === "all" ? "rgba(201,168,76,0.4)" : activeTabMeta.color + "50"}`,
              borderRadius: "3px",
              transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
              pointerEvents: "none",
            }}
          />

          {TABS.map(tab => {
            const isActive = activeTab === tab.value;
            return (
              <button
                suppressHydrationWarning
                key={tab.value}
                data-tab={tab.value}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTab(tab.value)}
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-[3px] transition-all duration-300 whitespace-nowrap"
                style={{
                  fontFamily: "var(--font-space-mono)", fontSize: "0.67rem",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: isActive ? tab.color : "var(--text-muted)",
                  background: "transparent", border: "none", cursor: "pointer", zIndex: 1,
                }}
              >
                <span style={{ fontSize: "0.85rem" }}>{tab.icon}</span>
                <span>{tab.label}</span>
                <span style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  minWidth: "18px", height: "18px",
                  fontFamily: "var(--font-space-mono)", fontSize: "0.55rem",
                  borderRadius: "99px", padding: "0 5px",
                  background: isActive ? `${tab.color}20` : "rgba(154,150,144,0.1)",
                  color: isActive ? tab.color : "var(--text-muted)",
                  border: isActive ? `0.5px solid ${tab.color}40` : "0.5px solid rgba(154,150,144,0.2)",
                  transition: "all 0.3s ease",
                }}>
                  {getCount(tab.value)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Domain info strip */}
        {activeTab !== "all" && (
          <div
            className="mt-4 flex items-start gap-4 p-4 rounded-[3px]"
            style={{
              background: `${activeTabMeta.color}08`,
              border: `0.5px solid ${activeTabMeta.color}30`,
              animation: "fadeUp 0.4s ease both",
            }}
          >
            <div style={{
              width: "36px", height: "36px", borderRadius: "3px", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: `${activeTabMeta.color}15`,
              border: `0.5px solid ${activeTabMeta.color}40`,
              fontSize: "1.1rem",
            }}>
              {activeTabMeta.icon}
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "0.9rem", color: activeTabMeta.color, marginBottom: "3px" }}>
                {DOMAIN_INFO[activeTab as ProjectDomain].title}
              </p>
              <p style={{ fontFamily: "var(--font-syne)", fontSize: "0.82rem", lineHeight: 1.7, color: "var(--text-muted)" }}>
                {DOMAIN_INFO[activeTab as ProjectDomain].desc}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ── Project grid ── */}
      <div key={animKey}>
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 rounded-[3px]"
            style={{ border: "0.5px dashed var(--gold-border)", color: "var(--text-muted)" }}
          >
            <span style={{ fontSize: "2rem", marginBottom: "12px", opacity: 0.4 }}>◈</span>
            <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.75rem", letterSpacing: "0.1em" }}>
              No projects in this category yet
            </p>
          </div>
        ) : (
          <>
            {/* ── Always-visible initial cards ── */}
            {initFeatured.length > 0 && (
              <div
                className="grid gap-5 mb-5"
                style={{
                  gridTemplateColumns: initFeatured.length === 1 ? "1fr" : "repeat(auto-fit,minmax(280px,1fr))",
                  animation: "fadeUp 0.5s ease both",
                }}
              >
                {initFeatured.map(p => (
                  <ProjectCard key={p.name} project={p} featured onOpen={setModalProject} />
                ))}
              </div>
            )}

            {initSecondary.length > 0 && (
              <>
                {initFeatured.length > 0 && <Divider label="More projects" />}
                <div
                  className="grid gap-4"
                  style={{
                    gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
                    animation: "fadeUp 0.5s 0.1s ease both",
                  }}
                >
                  {initSecondary.map(p => (
                    <ProjectCard key={p.name} project={p} onOpen={setModalProject} />
                  ))}
                </div>
              </>
            )}

            {/* ── Expandable hidden cards ── */}
            {hasMore && (
              <ExpandableGrid show={showAll}>
                <>
                  {extraFeatured.length > 0 && (
                    <>
                      <Divider label="More projects" />
                      <div
                        className="grid gap-5 mb-5"
                        style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}
                      >
                        {extraFeatured.map(p => (
                          <ProjectCard key={p.name} project={p} featured onOpen={setModalProject} />
                        ))}
                      </div>
                    </>
                  )}

                  {extraSecondary.length > 0 && (
                    <>
                      {extraFeatured.length === 0 && <Divider label="More projects" />}
                      <div
                        className="grid gap-4"
                        style={{ gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))" }}
                      >
                        {extraSecondary.map(p => (
                          <ProjectCard key={p.name} project={p} onOpen={setModalProject} />
                        ))}
                      </div>
                    </>
                  )}
                </>
              </ExpandableGrid>
            )}

            {/* ── Show More / Show Less button ── */}
            {hasMore && (
              <div className="flex justify-center mt-8">
                {!showAll ? (
                  <button
                    suppressHydrationWarning
                    ref={expandBtnRef}
                    onClick={handleShowMore}
                    className="group inline-flex items-center gap-3 px-6 py-3 rounded-[3px] transition-all duration-300"
                    style={{
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      background: "rgba(201,168,76,0.06)",
                      border: "0.5px solid rgba(201,168,76,0.28)",
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "rgba(201,168,76,0.12)";
                      el.style.borderColor = "rgba(201,168,76,0.5)";
                      el.style.transform = "translateY(-2px)";
                      el.style.boxShadow = "0 8px 24px rgba(201,168,76,0.15)";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "rgba(201,168,76,0.06)";
                      el.style.borderColor = "rgba(201,168,76,0.28)";
                      el.style.transform = "none";
                      el.style.boxShadow = "none";
                    }}
                  >
                    {/* shimmer sweep on hover */}
                    <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7" rx="1"/>
                        <rect x="14" y="3" width="7" height="7" rx="1"/>
                        <rect x="3" y="14" width="7" height="7" rx="1"/>
                        <rect x="14" y="14" width="7" height="7" rx="1"/>
                      </svg>
                      Show {hiddenCount} More Project{hiddenCount > 1 ? "s" : ""}
                    </span>
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2"
                      style={{ transition: "transform 0.3s ease" }}
                    >
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </button>
                ) : (
                  <button
                    suppressHydrationWarning
                    onClick={handleShowLess}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-[3px] transition-all duration-300"
                    style={{
                      fontFamily: "var(--font-space-mono)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      background: "rgba(255,255,255,0.03)",
                      border: "0.5px solid rgba(255,255,255,0.1)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.borderColor = "rgba(255,255,255,0.2)";
                      el.style.color = "var(--text)";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.borderColor = "rgba(255,255,255,0.1)";
                      el.style.color = "var(--text-muted)";
                    }}
                  >
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2"
                    >
                      <path d="M18 15l-6-6-6 6"/>
                    </svg>
                    Show Less
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── CTA bar ── */}
      <div
        data-reveal
        className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-[3px]"
        style={{
          background: "var(--dark-card)",
          border: "0.5px solid var(--gold-border)",
          clipPath: "polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,0 100%)",
          position: "relative", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: "20%", right: "60%", height: "1px", background: "linear-gradient(90deg,transparent,var(--gold),transparent)", opacity: 0.4 }} />
        <div>
          <p style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "1rem", color: "var(--text)" }}>
            Interested in collaborating?
          </p>
          <p style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "4px" }}>
            Lihat semua project di GitHub atau hubungi langsung.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <a
            href="https://github.com/dwmhranii"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[3px] transition-all duration-300"
            style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", border: "0.5px solid var(--gold-border)", color: "var(--text-muted)", textDecoration: "none" }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color="var(--gold)"; el.style.borderColor="var(--gold)"; el.style.background="var(--gold-glow)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color="var(--text-muted)"; el.style.borderColor="var(--gold-border)"; el.style.background="transparent"; }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
            GitHub
          </a>
          <a
            href="mailto:maharanidwi883@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[3px] transition-all duration-300"
            style={{ fontFamily: "var(--font-space-mono)", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", background: "linear-gradient(135deg,var(--gold-light),var(--gold))", color: "#080a0f", textDecoration: "none", clipPath: "polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))" }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow="0 8px 24px rgba(201,168,76,0.35)"; el.style.transform="translateY(-2px)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow="none"; el.style.transform="none"; }}
          >
            Hire Me →
          </a>
        </div>
      </div>

      {/* Modal */}
      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </SectionWrapper>
  );
}

/* ── Small helper ── */
function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 my-8">
      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: "0.62rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
        {label}
      </span>
      <div style={{ flex: 1, height: "0.5px", background: "linear-gradient(90deg,var(--gold-border),transparent)" }} />
    </div>
  );
}
