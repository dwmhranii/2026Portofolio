"use client";

import { profile } from "@/data/portfolio";

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const socials = [
  { href: profile.linkedin, icon: <LinkedInIcon />, label: "LinkedIn" },
  { href: profile.github, icon: <GithubIcon />, label: "GitHub" },
  { href: `mailto:${profile.email}`, icon: <MailIcon />, label: "Email" },
];

export function HeroSocials() {
  return (
    <div
      className="flex items-center justify-center gap-3 mt-6"
      style={{ animation: "fadeUp 0.9s 0.85s ease both" }}
    >
      {socials.map(({ href, icon, label }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={label}
          className="w-10 h-10 flex items-center justify-center rounded-[3px]
            border border-[var(--gold-border)] text-[var(--text-muted)]
            transition-all duration-300
            hover:border-[var(--gold)] hover:text-[var(--gold)]
            hover:bg-[rgba(201,168,76,0.06)] hover:-translate-y-0.5"
        >
          {icon}
        </a>
      ))}

      {/* Divider + phone */}
      <div className="w-px h-6 bg-[var(--gold-border)] mx-2" />
      <span className="font-mono text-[0.65rem] tracking-[0.1em] text-[var(--text-muted)]">
        {profile.phone}
      </span>
    </div>
  );
}
