// src/components/CustomCursor.tsx
"use client";

import { useEffect, useState } from "react";
import { useCustomCursor } from "@/hooks/useCustomCursor";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const { dotRef, ringRef, isHovered, isHidden } = useCustomCursor();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Outer wrapper to prevent layout shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
        style={{ opacity: isHidden ? 0 : 1, transition: "opacity 0.25s ease" }}
      >
        {/* Cursor Dot */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--gold)] pointer-events-none"
          style={{
            willChange: "transform",
            boxShadow: "0 0 8px var(--gold)",
            transform: "translate3d(-100px, -100px, 0)",
          }}
        />

        {/* Cursor Ring */}
        <div
          ref={ringRef}
          className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[var(--gold)] pointer-events-none transition-[width,height,border-color,background-color]"
          style={{
            willChange: "transform",
            transform: "translate3d(-100px, -100px, 0)",
            background: isHovered ? "var(--gold-glow)" : "transparent",
            borderColor: isHovered ? "var(--gold)" : "var(--gold-border)",
            width: isHovered ? "48px" : "32px",
            height: isHovered ? "48px" : "32px",
            transitionDuration: "0.2s",
            transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        />
      </div>
    </>
  );
}
