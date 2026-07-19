// src/hooks/useCustomCursor.ts
import { useEffect, useRef, useState } from "react";

export function useCustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);

  // Position of mouse
  const mouseRef = useRef({ x: -100, y: -100 });
  // Position of ring (lagged)
  const ringPosRef = useRef({ x: -100, y: -100 });

  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (isHidden) setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseEnter = () => {
      setIsHidden(false);
    };

    const updatePosition = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot && ring) {
        // Direct translation for dot
        dot.style.transform = `translate3d(calc(${mouseRef.current.x}px - 50%), calc(${mouseRef.current.y}px - 50%), 0)`;

        // Linear interpolation (lerp) for ring to create lagging trailing effect
        const ease = 0.15;
        ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * ease;
        ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * ease;

        ring.style.transform = `translate3d(calc(${ringPosRef.current.x}px - 50%), calc(${ringPosRef.current.y}px - 50%), 0)`;
      }

      requestRef.current = requestAnimationFrame(updatePosition);
    };

    // Event listeners to detect hovers on interactive elements
    const handleHoverStart = () => setIsHovered(true);
    const handleHoverEnd = () => setIsHovered(false);

    const setupHoverListeners = () => {
      const targets = document.querySelectorAll("a, button, [role='button'], input, textarea, select");
      targets.forEach((target) => {
        target.addEventListener("mouseenter", handleHoverStart);
        target.addEventListener("mouseleave", handleHoverEnd);
      });
    };

    // Setup MutationObserver to watch for dynamically added elements (like modals opening, tab switching)
    const observer = new MutationObserver(() => {
      setupHoverListeners();
    });

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    setupHoverListeners();
    observer.observe(document.body, { childList: true, subtree: true });
    requestRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isHidden]);

  return { dotRef, ringRef, isHovered, isHidden };
}
