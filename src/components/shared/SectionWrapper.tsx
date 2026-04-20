"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  withTopBorder?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className = "",
  withTopBorder = true,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Stagger reveal for direct children with data-reveal
    const revealEls = el.querySelectorAll<HTMLElement>("[data-reveal]");
    revealEls.forEach((child, i) => {
      child.style.opacity = "0";
      child.style.transform = "translateY(28px)";
      child.style.transition = `opacity 0.7s ease ${i * 100}ms, transform 0.7s ease ${i * 100}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEls.forEach((child) => {
              child.style.opacity = "1";
              child.style.transform = "translateY(0)";
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{
        borderTop: withTopBorder
          ? "0.5px solid var(--gold-border)"
          : undefined,
      }}
    >
      {/* Subtle grid bg */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none grid-bg"
        style={{ opacity: 0.35 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-6 md:px-12 py-24">
        {children}
      </div>
    </section>
  );
}
