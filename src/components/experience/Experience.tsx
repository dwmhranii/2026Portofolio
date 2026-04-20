"use client";

import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ExperienceCard } from "./ExperienceCard";
import { experiences } from "@/data/portfolio";


export function Experience() {
  return (
    <SectionWrapper id="experience">
      {/* Header */}
      <div data-reveal>
        <SectionHeader
          label="Career Path"
          titlePlain="Work"
          titleGold="Experience"
          subtitle="Perjalanan karir dan pengalaman profesional — klik setiap item untuk detail."
        />
      </div>

      {/* Timeline */}
      <div className="max-w-2xl">
        {experiences.map((exp, i) => (
          <ExperienceCard
            key={exp.company + exp.period}
            exp={exp}
            index={i}
            isLast={i === experiences.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
