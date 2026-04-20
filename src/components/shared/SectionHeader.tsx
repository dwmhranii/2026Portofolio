"use client";

// src/components/shared/SectionHeader.tsx

interface SectionHeaderProps {
  label: string;        // e.g. "Tech Stack"
  titlePlain: string;   // e.g. "Skills &"
  titleGold: string;    // e.g. "Expertise"
  subtitle?: string;
}

export function SectionHeader({
  label,
  titlePlain,
  titleGold,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-14">
      {/* Label row */}
      <div className="flex items-center gap-4 mb-4">
        <span
          className="font-mono text-[0.68rem] tracking-[0.22em] uppercase"
          style={{ color: "var(--gold)" }}
        >
          {label}
        </span>
        <div
          className="flex-1 h-px"
          style={{
            background:
              "linear-gradient(90deg, var(--gold-border), transparent)",
          }}
        />
      </div>

      {/* Title */}
      <h2
        className="font-display font-extrabold leading-[1.05]"
        style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
      >
        <span style={{ color: "var(--text)" }}>{titlePlain} </span>
        <span
          style={{
            background:
              "linear-gradient(135deg, var(--gold-light), var(--gold))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {titleGold}
        </span>
      </h2>

      {subtitle && (
        <p
          className="mt-3 font-body text-[0.92rem] leading-relaxed max-w-lg"
          style={{ color: "var(--text-muted)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
