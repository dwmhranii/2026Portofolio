"use client";

interface ScrollIndicatorProps {
  targetId?: string;
}

export function ScrollIndicator({ targetId = "skills" }: ScrollIndicatorProps) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      suppressHydrationWarning
      onClick={handleClick}
      aria-label="Scroll ke bawah"
      className="absolute bottom-10 left-1/2 -translate-x-1/2
        flex flex-col items-center gap-2 group
        transition-opacity duration-300 hover:opacity-70"
      style={{ animation: "fadeUp 1s 1.2s ease both" }}
    >
      <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--text-muted)]">
        scroll
      </span>
      <div className="scroll-indicator flex flex-col items-center gap-[3px]">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-px bg-[var(--gold)]"
            style={{
              height: i === 1 ? "20px" : "10px",
              opacity: 1 - i * 0.25,
            }}
          />
        ))}
        {/* Arrowhead */}
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className="text-[var(--gold)]"
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </button>
  );
}
