"use client";

import { floatingTags } from "@/data/portfolio";

const TAG_POSITIONS = [
  { left: "7%", top: "22%" },
  { right: "9%", top: "18%" },
  { left: "13%", bottom: "28%" },
  { right: "7%", bottom: "22%" },
  { left: "3%", top: "55%" },
  { right: "3%", top: "60%" },
  { left: "40%", top: "8%" },
  { right: "35%", bottom: "8%" },
] as const;

const FLOAT_DURATIONS = [7, 9, 11, 8, 10, 6, 12, 9];

export function FloatingTags() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {floatingTags.slice(0, TAG_POSITIONS.length).map((tag, i) => (
        <span
          key={tag}
          className="float-tag absolute"
          style={{
            ...TAG_POSITIONS[i],
            animationName: "float",
            animationDuration: `${FLOAT_DURATIONS[i]}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            animationDirection: i % 2 === 0 ? "alternate" : "alternate-reverse",
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
