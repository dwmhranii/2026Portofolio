"use client";

import { profile, CV_URL } from "@/data/portfolio";

interface HeroCTAProps {
  onScrollToProjects?: () => void;
}

export function HeroCTA({ onScrollToProjects }: HeroCTAProps) {
  const handleDownloadCV = () => {
    window.open(CV_URL, "_blank");
  };

  return (
    <div
      className="flex flex-wrap items-center justify-start gap-4 mt-2"
      style={{ animation: "fadeUp 0.9s 0.6s ease both" }}
    >
      {/* Primary — Gold filled */}
      <a
        href={`mailto:${profile.email}`}
        className="btn-cut inline-flex items-center gap-2 px-7 py-3.5
          bg-gradient-to-br from-[var(--gold-light)] to-[var(--gold)]
          text-[#080a0f] font-bold text-[0.82rem] tracking-[0.1em] uppercase
          transition-all duration-300 hover:-translate-y-1
          hover:shadow-[0_8px_32px_rgba(201,168,76,0.35)]
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
      >
        Hubungi Saya
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>

      {/* Secondary — Gold outline */}
      <button
        suppressHydrationWarning
        onClick={onScrollToProjects}
        className="inline-flex items-center gap-2 px-7 py-3.5
          border border-[var(--gold)] text-[var(--gold)]
          font-semibold text-[0.82rem] tracking-[0.1em] uppercase rounded-[3px]
          bg-transparent transition-all duration-300
          hover:bg-[rgba(201,168,76,0.08)] hover:-translate-y-1
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
      >
        Lihat Projek
      </button>

      {/* Tertiary — Download CV */}
      <button
        suppressHydrationWarning
        onClick={handleDownloadCV}
        className="inline-flex items-center gap-2 px-6 py-3.5
          text-[var(--text-muted)] font-mono text-[0.72rem] tracking-[0.12em] uppercase
          border border-[rgba(255,255,255,0.08)] rounded-[3px]
          transition-all duration-300 hover:border-[rgba(201,168,76,0.3)]
          hover:text-[var(--gold)] focus:outline-none"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download CV
      </button>
    </div>
  );
}
