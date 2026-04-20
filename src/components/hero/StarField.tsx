"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.8 + 0.4,
    delay: Math.random() * 6,
    duration: Math.random() * 4 + 2,
  }));
}

export function StarField({ count = 90 }: { count?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const stars = generateStars(count);
    const fragment = document.createDocumentFragment();

    stars.forEach((star) => {
      const el = document.createElement("div");
      el.style.cssText = `
        position: absolute;
        left: ${star.x}%;
        top: ${star.y}%;
        width: ${star.size}px;
        height: ${star.size}px;
        background: white;
        border-radius: 50%;
        animation: twinkle ${star.duration}s ${star.delay}s ease-in-out infinite alternate;
      `;
      fragment.appendChild(el);
    });

    container.appendChild(fragment);
    return () => {
      container.innerHTML = "";
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    />
  );
}
