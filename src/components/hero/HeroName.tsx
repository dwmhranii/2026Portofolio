"use client";

import { profile } from "@/data/portfolio";

export function HeroName() {
  // Split name for two-line layout
  const [first, ...rest] = profile.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <div
      className="mb-4 leading-[0.92] tracking-tight select-none"
      style={{ animation: "fadeUp 0.9s 0.15s ease both" }}
    >
      {/* First name */}
      <h1
        className="text-gold-gradient block font-display font-extrabold"
        style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)" }}
      >
        {first}
      </h1>

      {/* Last name — slightly indented for visual rhythm */}
      <h1
        className="text-gold-gradient block font-display font-extrabold"
        style={{
          fontSize: "clamp(3.5rem, 9vw, 7rem)",
          paddingLeft: "clamp(1rem, 3vw, 3rem)",
        }}
      >
        {lastName}
      </h1>
    </div>
  );
}
