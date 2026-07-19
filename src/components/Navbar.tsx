"use client";

import { useState, useEffect } from "react";
import { profile } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(8,10,15,0.85)"
          : "rgba(8,10,15,0.3)",
        backdropFilter: scrolled ? "blur(14px)" : "blur(4px)",
        borderBottom: scrolled
          ? "0.5px solid var(--gold-border)"
          : "0.5px solid transparent",
      }}
    >
      {/* Gold shimmer bar at very top */}
      <div className="gold-shimmer-bar" />

      <nav
        className="flex items-center justify-between px-4 md:px-8 py-4 max-w-[1300px] mx-auto w-full"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
          className="flex items-center gap-2 group"
          aria-label="Home"
        >
          <div
            className="w-7 h-7 border border-[var(--gold)] rounded-[2px]
              flex items-center justify-center
              transition-all duration-300 group-hover:bg-[var(--gold-glow)]"
          >
            <span className="font-mono text-[0.6rem] font-bold text-[var(--gold)]">
              DM
            </span>
          </div>
          <span className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-[var(--gold)] hidden sm:block">
            {profile.nameShort} // Portfolio
          </span>
        </a>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = activeSection === id;
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNav(e, href)}
                  className="relative font-mono text-[0.72rem] tracking-[0.12em] uppercase
                    transition-colors duration-300 pb-1"
                  style={{
                    color: isActive ? "var(--gold)" : "var(--text-muted)",
                  }}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                  {/* Active underline */}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px bg-[var(--gold)]
                      transition-all duration-300"
                    style={{ width: isActive ? "100%" : "0%" }}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA button */}
        <a
          href={`mailto:${profile.email}`}
          className="hidden sm:inline-flex items-center gap-2
            px-4 py-2 font-mono text-[0.68rem] tracking-[0.1em] uppercase
            border border-[var(--gold-border)] text-[var(--gold)]
            rounded-[3px] transition-all duration-300
            hover:bg-[var(--gold-glow)] hover:border-[var(--gold)]"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]"
            style={{ animation: "pulseGold 2s ease-in-out infinite" }}
          />
          Hire Me
        </a>

        {/* Mobile menu icon */}
        <button
          suppressHydrationWarning
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {[0, 1, 2].map((i) => {
            let transform = "none";
            let opacity = i === 1 && mobileMenuOpen ? 0 : i === 1 ? 0.5 : 1;
            if (mobileMenuOpen) {
              if (i === 0) transform = "translateY(7px) rotate(45deg)";
              if (i === 2) transform = "translateY(-7px) rotate(-45deg)";
            }
            return (
              <span
                key={i}
                className="block w-5 h-px bg-[var(--gold)] transition-all duration-300"
                style={{
                  opacity,
                  transform,
                  transformOrigin: "center",
                }}
              />
            );
          })}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div
          className="md:hidden flex flex-col px-6 py-6 gap-4 border-t border-[var(--gold-border)]"
          style={{
            background: "rgba(8,10,15,0.96)",
            backdropFilter: "blur(16px)",
            animation: "fadeIn 0.25s ease both",
          }}
        >
          <ul className="flex flex-col gap-5" role="list">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.slice(1);
              const isActive = activeSection === id;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => {
                      handleNav(e, href);
                      setMobileMenuOpen(false);
                    }}
                    className="font-mono text-[0.8rem] tracking-[0.12em] uppercase transition-colors duration-300 block"
                    style={{
                      color: isActive ? "var(--gold)" : "var(--text-muted)",
                    }}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
          {/* CTA in mobile menu */}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 mt-2
              px-4 py-3 font-mono text-[0.7rem] tracking-[0.1em] uppercase
              border border-[var(--gold-border)] text-[var(--gold)]
              rounded-[3px] transition-all duration-300
              hover:bg-[var(--gold-glow)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
