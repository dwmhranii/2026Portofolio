"use client";

import { useEffect, useState, useCallback } from "react";
import type { Project, ProjectMedia } from "@/data/portfolio";
import { DOMAIN_META } from "./ProjectCard";

const TYPE_META: Record<Project["type"], { label: string; color: string }> = {
  capstone:   { label: "Capstone",   color: "#34d399" },
  thesis:     { label: "Thesis",     color: "#a78bfa" },
  personal:   { label: "Personal",   color: "#4fc3f7" },
  internship: { label: "Internship", color: "#fb923c" },
};

/* ── Scroll lock ── */
function useLockScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [active]);
}

/* ── Tombol satu repo ── */
function RepoLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display:"flex", alignItems:"center", gap:"10px",
        padding:"10px 16px", borderRadius:"3px",
        background:"rgba(167,139,250,0.08)",
        border:"0.5px solid rgba(167,139,250,0.35)",
        color:"#a78bfa", textDecoration:"none",
        fontFamily:"var(--font-space-mono)", fontSize:"0.7rem",
        letterSpacing:"0.08em", transition:"all 0.25s ease",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = "rgba(167,139,250,0.16)";
        el.style.transform = "translateX(4px)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = "rgba(167,139,250,0.08)";
        el.style.transform = "none";
      }}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
      <span style={{ flex: 1 }}>{label}</span>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft:"auto" }}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
      </svg>
    </a>
  );
}

/* ── Source access badge ── */
function SourceBadge({ project, accent }: { project: Project; accent: string }) {
  if (project.sourceAccess === "public" && project.githubUrl) {

    // Array — multiple repos, tampil sebagai tombol terpisah
    if (Array.isArray(project.githubUrl)) {
      return (
        <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
          {project.githubUrl.map((repo) => (
            <RepoLink key={repo.url} url={repo.url} label={repo.label} />
          ))}
        </div>
      );
    }

    // String biasa — single repo
    return <RepoLink url={project.githubUrl} label="View Source Code" />;
  }

  if (project.sourceAccess === "private") {
    return (
      <div style={{
        display:"inline-flex", alignItems:"center", gap:"10px",
        padding:"11px 16px", borderRadius:"3px",
        background:"rgba(154,150,144,0.06)",
        border:"0.5px solid rgba(154,150,144,0.2)",
        fontFamily:"var(--font-space-mono)", fontSize:"0.7rem",
        letterSpacing:"0.08em", color:"var(--text-muted)",
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
        Private Repository
        <span style={{
          marginLeft:"auto", fontSize:"0.58rem", padding:"2px 8px",
          borderRadius:"99px",
          background:"rgba(154,150,144,0.1)",
          border:"0.5px solid rgba(154,150,144,0.2)",
        }}>
          Restricted
        </span>
      </div>
    );
  }

  // sourceAccess === "none"
  return (
    <div style={{
      display:"inline-flex", alignItems:"center", gap:"10px",
      padding:"11px 16px", borderRadius:"3px",
      background:"rgba(154,150,144,0.04)",
      border:"0.5px dashed rgba(154,150,144,0.15)",
      fontFamily:"var(--font-space-mono)", fontSize:"0.7rem",
      letterSpacing:"0.08em", color:"rgba(154,150,144,0.5)",
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
      Source code tidak tersedia
    </div>
  );
}

/* ── Single media item renderer ── */
function MediaItem({ item, accent, galleryIdx, setGalleryIdx }: {
  item: import("@/data/portfolio").ProjectMediaItem;
  accent: string;
  galleryIdx: number;
  setGalleryIdx: (i: number) => void;
}) {
  const border = `0.5px solid ${accent}30`;

  if (item.kind === "image") {
    return (
      <div style={{ borderRadius:"4px", overflow:"hidden", border }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt={item.alt} style={{ width:"100%", maxHeight:"300px", objectFit:"cover", display:"block" }} />
        {item.caption && <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"var(--text-muted)", padding:"10px 14px" }}>{item.caption}</p>}
      </div>
    );
  }

  if (item.kind === "gallery") {
    const { images } = item;
    return (
      <div>
        <div style={{ borderRadius:"4px", overflow:"hidden", border, marginBottom:"10px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[galleryIdx]?.src} alt={images[galleryIdx]?.alt} style={{ width:"100%", height:"260px", objectFit:"cover", display:"block" }} />
          {images[galleryIdx]?.caption && <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"var(--text-muted)", padding:"10px 14px" }}>{images[galleryIdx].caption}</p>}
        </div>
        {images.length > 1 && (
          <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
            {images.map((img, i) => (
              <button suppressHydrationWarning key={i} onClick={() => setGalleryIdx(i)} style={{ width:"64px", height:"48px", borderRadius:"3px", overflow:"hidden", border:`0.5px solid ${i === galleryIdx ? accent : "var(--gold-border)"}`, cursor:"pointer", padding:0, background:"none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} style={{ width:"100%", height:"100%", objectFit:"cover", opacity: i === galleryIdx ? 1 : 0.4 }} />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (item.kind === "web") {
    return (
      <div style={{ borderRadius:"4px", overflow:"hidden", border }}>
        <div style={{ display:"flex", alignItems:"center", gap:"8px", padding:"10px 14px", borderBottom:`0.5px solid ${accent}20`, background:"rgba(14,17,23,0.95)" }}>
          <div style={{ display:"flex", gap:"5px" }}>
            {["#ef4444","#f59e0b","#22c55e"].map(c => <div key={c} style={{ width:"10px", height:"10px", borderRadius:"50%", background:c, opacity:.7 }} />)}
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.05)", border:"0.5px solid rgba(255,255,255,0.08)", borderRadius:"3px", padding:"4px 10px" }}>
            <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:"var(--text-muted)" }}>{item.label ?? item.url}</span>
          </div>
          <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, textDecoration:"none", padding:"4px 10px", border:`0.5px solid ${accent}40`, borderRadius:"3px" }}>Open ↗</a>
        </div>
        <iframe src={item.url} title={item.label ?? "Live preview"} style={{ width:"100%", height:"300px", border:"none", display:"block" }} sandbox="allow-scripts allow-same-origin allow-forms" />
      </div>
    );
  }

  if (item.kind === "video") {
    if (item.youtubeId) {
      const embedUrl = `https://www.youtube.com/embed/${item.youtubeId}?rel=0&modestbranding=1`;
      return (
        <div style={{ borderRadius:"4px", overflow:"hidden", border, background:"#000" }}>
          {item.title && (
            <div style={{ display:"flex", alignItems:"center", gap:"8px", padding:"10px 14px", borderBottom:`0.5px solid ${accent}20`, background:"rgba(14,17,23,0.95)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#ff0000"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z"/><polygon fill="white" points="9.75,15.02 15.5,12 9.75,8.98"/></svg>
              <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"var(--text-muted)", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.title}</span>
              <a href={`https://www.youtube.com/watch?v=${item.youtubeId}`} target="_blank" rel="noopener noreferrer" style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, textDecoration:"none", padding:"3px 8px", border:`0.5px solid ${accent}40`, borderRadius:"3px" }}>YouTube ↗</a>
            </div>
          )}
          <div style={{ position:"relative", paddingBottom:"56.25%", height:0 }}>
            <iframe src={embedUrl} title={item.title ?? "Video"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%", border:"none" }} />
          </div>
        </div>
      );
    }
    if (item.driveId) {
      const embedUrl = `https://drive.google.com/file/d/${item.driveId}/preview`;
      return (
        <div style={{ borderRadius:"4px", overflow:"hidden", border, background:"rgba(8,10,15,0.8)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", padding:"10px 14px", borderBottom:`0.5px solid ${accent}20`, background:"rgba(14,17,23,0.95)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color:accent }}><path d="M12.75 2.25L22.5 18.75H3L12.75 2.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M3 18.75L8.25 9.75L13.5 18.75H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.5"/></svg>
            <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"var(--text-muted)", flex:1 }}>{item.title ?? "Google Drive Video"}</span>
            <a href={`https://drive.google.com/file/d/${item.driveId}/view`} target="_blank" rel="noopener noreferrer" style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, textDecoration:"none", padding:"3px 8px", border:`0.5px solid ${accent}40`, borderRadius:"3px" }}>Open ↗</a>
          </div>
          <div style={{ position:"relative", paddingBottom:"56.25%", height:0 }}>
            <iframe src={embedUrl} title={item.title ?? "Video"} allow="autoplay" allowFullScreen style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%", border:"none" }} />
          </div>
        </div>
      );
    }
    if (item.src) {
      return (
        <div style={{ borderRadius:"4px", overflow:"hidden", border }}>
          <video controls poster={item.poster} style={{ width:"100%", display:"block", maxHeight:"300px", background:"#000" }}>
            <source src={item.src} type="video/mp4" />
          </video>
          {item.title && <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"var(--text-muted)", padding:"10px 14px" }}>{item.title}</p>}
        </div>
      );
    }
  }
  return null;
}

/* ── Tab label helper ── */
function getTabLabel(item: import("@/data/portfolio").ProjectMediaItem): string {
  if (item.kind === "video") return item.title ?? "Video";
  if (item.kind === "gallery") return "Gallery";
  if (item.kind === "web")     return "Live Demo";
  return "Photo";
}

function getTabIcon(item: import("@/data/portfolio").ProjectMediaItem): string {
  if (item.kind === "video")   return "▶";
  if (item.kind === "gallery") return "⬜";
  if (item.kind === "web")     return "🌐";
  return "📷";
}

/* ── MediaPanel — handles single item OR array with tabs ── */
function MediaPanel({ media, accent }: { media: ProjectMedia; accent: string }) {
  const [activeTab, setActiveTab] = useState(0);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const items: import("@/data/portfolio").ProjectMediaItem[] = Array.isArray(media) ? media : [media];
  const current = items[activeTab];
  if (!current) return null;

  return (
    <div>
      {items.length > 1 && (
        <div style={{ display:"flex", gap:"4px", marginBottom:"10px", flexWrap:"wrap" }}>
          {items.map((item, i) => {
            const isActive = i === activeTab;
            return (
              <button
                suppressHydrationWarning
                key={i}
                onClick={() => { setActiveTab(i); setGalleryIdx(0); }}
                style={{
                  display:"inline-flex", alignItems:"center", gap:"5px",
                  fontFamily:"var(--font-space-mono)", fontSize:"0.62rem",
                  letterSpacing:"0.08em", textTransform:"uppercase",
                  padding:"5px 12px", borderRadius:"3px",
                  background: isActive ? `${accent}15` : "transparent",
                  border: `0.5px solid ${isActive ? accent + "60" : "var(--gold-border)"}`,
                  color: isActive ? accent : "var(--text-muted)",
                  cursor:"pointer", transition:"all 0.2s ease",
                }}
              >
                <span style={{ fontSize:"0.75rem" }}>{getTabIcon(item)}</span>
                {getTabLabel(item)}
              </button>
            );
          })}
        </div>
      )}
      <MediaItem
        item={current}
        accent={accent}
        galleryIdx={galleryIdx}
        setGalleryIdx={setGalleryIdx}
      />
    </div>
  );
}

/* ── Media placeholder ── */
function MediaPlaceholder({ project, accent }: { project: Project; accent: string }) {
  const isPhotoProject = project.domains.includes("iot") || project.domains.includes("mobile");

  if (project.liveUrl) {
    return (
      <div style={{ borderRadius:"4px", border:`0.5px solid ${accent}30`, background:"rgba(8,10,15,0.6)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"300px", gap:"16px" }}>
        <div style={{ fontSize:"2.2rem", opacity:0.4 }}>🌐</div>
        <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.68rem", color:`${accent}70`, letterSpacing:"0.08em", textAlign:"center", lineHeight:1.7 }}>
          Live demo tersedia.<br/>Klik <strong>Open Live Demo</strong> di bawah.
        </p>
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
          style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.68rem", letterSpacing:"0.1em", textTransform:"uppercase", padding:"10px 22px", borderRadius:"3px", background:`${accent}12`, border:`0.5px solid ${accent}40`, color:accent, textDecoration:"none" }}>
          Open Live Demo →
        </a>
      </div>
    );
  }

  return (
    <div style={{ borderRadius:"4px", border:`0.5px dashed ${accent}20`, background:`${accent}03`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"260px", gap:"14px", padding:"28px", textAlign:"center" }}>
      <div style={{ width:"48px", height:"48px", borderRadius:"4px", background:`${accent}10`, border:`0.5px dashed ${accent}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem", opacity:0.6 }}>
        {isPhotoProject ? "📸" : "🖼️"}
      </div>
      <div>
        <p style={{ fontFamily:"var(--font-syne)", fontWeight:600, fontSize:"0.84rem", color:`${accent}70`, marginBottom:"8px" }}>
          {isPhotoProject ? "Tambahkan foto hardware / screenshot" : "Tambahkan screenshot atau live URL"}
        </p>
        <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.63rem", color:"var(--text-muted)", lineHeight:1.75, letterSpacing:"0.04em" }}>
          Taruh file di{" "}
          <code style={{ color:accent, fontSize:"0.6rem" }}>/public/projects/</code>
          <br/>
          lalu isi field <code style={{ color:accent, fontSize:"0.6rem" }}>media</code> di{" "}
          <code style={{ color:accent, fontSize:"0.6rem" }}>portfolio.ts</code>
        </p>
      </div>
      <div style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.58rem", color:`${accent}35`, padding:"4px 14px", border:`0.5px dashed ${accent}20`, borderRadius:"3px", letterSpacing:"0.1em" }}>
        // TODO: add media
      </div>
    </div>
  );
}

/* ── Main Modal ── */
interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const isOpen = !!project;
  useLockScroll(isOpen);

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  }, [onClose]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  if (!project) return null;

  const typeMeta = TYPE_META[project.type];
  const primaryDomain = DOMAIN_META[project.domains[0]];
  const accent = primaryDomain.color;

  return (
    <div
      onClick={onClose}
      style={{
        position:"fixed", inset:0, zIndex:9999,
        background:"rgba(4,6,10,0.92)",
        backdropFilter:"blur(16px)",
        display:"flex", alignItems:"center", justifyContent:"center",
        paddingTop:"80px",
        paddingBottom:"20px",
        paddingLeft:"20px",
        paddingRight:"20px",
        animation:"fadeIn 0.2s ease both",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width:"100%", maxWidth:"900px", maxHeight:"calc(100vh - 100px)",
          background:"var(--dark-2)",
          border:`0.5px solid ${accent}45`,
          borderRadius:"4px",
          overflow:"hidden",
          display:"flex", flexDirection:"column",
          clipPath:"polygon(0 0,calc(100% - 28px) 0,100% 28px,100% 100%,28px 100%,0 calc(100% - 28px))",
          animation:"modalSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both",
          position:"relative",
        }}
      >
        <div style={{ position:"absolute", top:0, left:"15%", right:"15%", height:"1px", background:`linear-gradient(90deg,transparent,${accent},transparent)`, zIndex:2 }} />

        {/* ── HEADER ── */}
        <div style={{ padding:"24px 28px 18px", borderBottom:`0.5px solid ${accent}18`, flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:"16px" }}>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"10px" }}>
                <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:accent, letterSpacing:"0.12em" }}>
                  {project.number} /
                </span>
                <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.62rem", color:"var(--text-muted)" }}>
                  {project.year}
                </span>
                <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.58rem", letterSpacing:"0.1em", textTransform:"uppercase", padding:"3px 10px", borderRadius:"3px", background:`${typeMeta.color}15`, border:`0.5px solid ${typeMeta.color}40`, color:typeMeta.color }}>
                  {typeMeta.label}
                </span>
              </div>
              <h2 style={{ fontFamily:"var(--font-syne)", fontWeight:800, fontSize:"clamp(1.4rem,3vw,2rem)", lineHeight:1.1, color:"var(--text)", marginBottom:"12px" }}>
                {project.name}
              </h2>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
                {project.domains.map(d => {
                  const dm = DOMAIN_META[d];
                  return (
                    <span key={d} style={{ display:"inline-flex", alignItems:"center", gap:"4px", fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", letterSpacing:"0.08em", textTransform:"uppercase", padding:"4px 10px", borderRadius:"3px", background:`${dm.color}12`, border:`0.5px solid ${dm.color}40`, color:dm.color }}>
                      {dm.icon} {dm.label}
                    </span>
                  );
                })}
              </div>
            </div>
            <button
              suppressHydrationWarning
              onClick={onClose}
              aria-label="Tutup"
              style={{ width:"36px", height:"36px", border:"0.5px solid var(--gold-border)", borderRadius:"3px", background:"transparent", color:"var(--text-muted)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.2s ease" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.borderColor=accent; el.style.color=accent; el.style.background=`${accent}0d`; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.borderColor="var(--gold-border)"; el.style.color="var(--text-muted)"; el.style.background="transparent"; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── BODY ── */}
        <div style={{ overflowY:"auto", overflowX:"hidden", flex:1, padding:"24px 28px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"24px", alignItems:"start" }}>

            {/* LEFT */}
            <div style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
              <div>
                <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"10px" }}>
                  Detail & Peran
                </p>
                <p style={{ fontFamily:"var(--font-syne)", fontSize:"0.88rem", lineHeight:1.85, color:"var(--text-muted)" }}>
                  {project.detail}
                </p>
              </div>

              {project.highlight && (
                <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"12px 16px", background:`${accent}08`, border:`0.5px solid ${accent}25`, borderRadius:"3px" }}>
                  <div style={{ width:"4px", height:"4px", borderRadius:"50%", background:accent, flexShrink:0 }} />
                  <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.72rem", color:accent, letterSpacing:"0.06em" }}>
                    {project.highlight}
                  </span>
                </div>
              )}

              <div>
                <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"10px" }}>
                  Tech Stack
                </p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
                  {project.stack.map(tech => (
                    <span key={tech} style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", letterSpacing:"0.06em", textTransform:"uppercase", padding:"5px 10px", borderRadius:"3px", background:"rgba(79,195,247,0.07)", border:"0.5px solid rgba(79,195,247,0.2)", color:"#4fc3f7" }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"10px" }}>
                  Source Code
                </p>
                <SourceBadge project={project} accent={accent} />
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display:"inline-flex", alignItems:"center", gap:"10px", padding:"11px 16px", borderRadius:"3px", background:`${accent}10`, border:`0.5px solid ${accent}35`, color:accent, textDecoration:"none", fontFamily:"var(--font-space-mono)", fontSize:"0.7rem", letterSpacing:"0.08em", transition:"all 0.25s ease" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background=`${accent}1e`; el.style.transform="translateX(4px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background=`${accent}10`; el.style.transform="none"; }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                  Open Live Demo
                  <span style={{ marginLeft:"auto", fontSize:"0.58rem", padding:"2px 8px", borderRadius:"99px", background:`${accent}15`, border:`0.5px solid ${accent}30` }}>
                    Live ●
                  </span>
                </a>
              )}
            </div>

            {/* RIGHT — media */}
            <div>
              <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:accent, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"10px" }}>
                {(() => {
                  if (!project.media) return "Media";
                  const items = Array.isArray(project.media) ? project.media : [project.media];
                  if (items.length > 1) return "Photos & Video";
                  const first = items[0];
                  if (first.kind === "web")   return "Live Preview";
                  if (first.kind === "video") return "Demo Video";
                  return "Gallery";
                })()}
              </p>
              {project.media
                ? <MediaPanel media={project.media} accent={accent} />
                : <MediaPlaceholder project={project} accent={accent} />
              }
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div style={{ padding:"14px 28px", borderTop:`0.5px solid ${accent}15`, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:"var(--text-muted)", letterSpacing:"0.06em" }}>
            Press{" "}
            <kbd style={{ padding:"2px 6px", border:"0.5px solid var(--gold-border)", borderRadius:"3px", fontSize:"0.58rem", background:"rgba(255,255,255,0.04)" }}>ESC</kbd>
            {" "}to close
          </span>
          <button
            suppressHydrationWarning
            onClick={onClose}
            style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.68rem", letterSpacing:"0.1em", textTransform:"uppercase", padding:"8px 20px", border:`0.5px solid ${accent}40`, borderRadius:"3px", color:accent, background:`${accent}08`, cursor:"pointer", transition:"all 0.2s ease" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background=`${accent}18`; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background=`${accent}08`; }}
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes modalSlideUp {
          from { opacity:0; transform:translateY(32px) scale(0.97); }
          to   { opacity:1; transform:none; }
        }
      `}</style>
    </div>
  );
}