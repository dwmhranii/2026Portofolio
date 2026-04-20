import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <main className="relative">
      {/* ── Navigation ──────────────────────────── */}
      <Navbar />

      {/* ── Hero ────────────────────────────────── */}
      <Hero />

      {/* ── Skills ──────────────────────────────── */}
      <Skills />

      {/* ── Experience ──────────────────────────── */}
      <Experience />

      {/* ── Education ───────────────────────────── */}
      <Education />

      {/* ── Projects ────────────────────────────── */}
      <Projects />

      {/* ── Contact ─────────────────────────────── */}
      <Contact />

      {/* ── Footer ──────────────────────────────── */}
      <footer
        className="text-center py-10 font-mono text-[0.65rem] tracking-[0.15em] uppercase"
        style={{
          color: "var(--text-muted)",
          borderTop: "0.5px solid var(--gold-border)",
          background: "rgba(8,10,15,0.8)",
        }}
      >
        <div className="flex flex-col items-center gap-3">
          {/* Gold separator */}
          <div
            className="w-12 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--gold), transparent)",
            }}
          />
          <div className="flex items-center gap-3">
            <span
              className="w-1 h-1 rounded-full"
              style={{ background: "var(--gold)" }}
            />
            <span>
              © {new Date().getFullYear()} Dwi Maharani Purwati — Built with
              Next.js + TypeScript + Tailwind CSS
            </span>
            <span
              className="w-1 h-1 rounded-full"
              style={{ background: "var(--gold)" }}
            />
          </div>
          <p style={{ color: "rgba(154,150,144,0.4)", fontSize: "0.6rem" }}>
            Designed & developed with 💛 in Madiun, Jawa Timur
          </p>
        </div>
      </footer>
    </main>
  );
}
