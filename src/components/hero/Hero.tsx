"use client";

import { HeroTypewriter } from "./HeroTypewriter";
import { HeroCTA } from "./HeroCTA";
import { HeroStats } from "./HeroStats";
import { profile } from "@/data/portfolio";

/* ── Aurora background orbs ─────────────────────── */
function AuroraOrbs() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="aurora-orb" style={{ width:"600px", height:"600px", background:"rgba(201,168,76,0.07)", top:"-200px", left:"-150px", ["--af-d" as string]:"14s" }} />
      <div className="aurora-orb" style={{ width:"500px", height:"500px", background:"rgba(79,195,247,0.05)", top:"10%", right:"-200px", ["--af-d" as string]:"18s" }} />
      <div className="aurora-orb" style={{ width:"400px", height:"400px", background:"rgba(167,139,250,0.04)", bottom:"-100px", left:"35%", ["--af-d" as string]:"11s" }} />
      <div className="aurora-orb" style={{ width:"250px", height:"250px", background:"rgba(201,168,76,0.09)", top:"45%", right:"8%", ["--af-d" as string]:"9s" }} />
    </div>
  );
}

/* ── Code rain strips ────────────────────────────── */
const STRIPS = [
  { chars:"01101GCP01CLOUD", left:"3%",  delay:"0s",   dur:"9s"  },
  { chars:"GOLANG>FIBER>ORM", left:"8%",  delay:"3s",   dur:"12s" },
  { chars:"ML>SVM>PYTORCH01", left:"91%", delay:"1.5s", dur:"10s" },
  { chars:"IoT>MQTT>NODE01 ", left:"96%", delay:"4s",   dur:"8s"  },
];
function CodeRain() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {STRIPS.map((s, i) => (
        <div key={i} className="code-strip" style={{ left:s.left, top:0, ["--cr-d" as string]:s.dur, ["--cr-del" as string]:s.delay }}>
          {s.chars}
        </div>
      ))}
    </div>
  );
}

/* ── Animated ring visual (desktop right col) ────── */
const CHIPS = [
  { label:"Golang",   angle:50,  r:"43%", color:"#4fc3f7"       },
  { label:"GCP",      angle:130, r:"43%", color:"var(--gold)"   },
  { label:"ML / SVM", angle:210, r:"43%", color:"#a78bfa"       },
  { label:"IoT",      angle:310, r:"43%", color:"#34d399"       },
];
function RingVisual() {
  return (
    <div aria-hidden="true" className="hero-right relative flex items-center justify-center" style={{ width:"100%", aspectRatio:"1" }}>
      {/* Outer ring */}
      <div className="spin-ring absolute" style={{ width:"88%", height:"88%", border:"0.5px dashed rgba(201,168,76,0.14)", borderRadius:"50%", ["--sr-d" as string]:"30s" }}>
        <div style={{ position:"absolute", top:"-4px", left:"50%", width:"8px", height:"8px", background:"var(--gold)", borderRadius:"50%", boxShadow:"0 0 14px rgba(201,168,76,0.9)", transform:"translateX(-50%)" }} />
      </div>

      {/* Mid ring reverse */}
      <div className="spin-rev absolute" style={{ width:"66%", height:"66%", border:"0.5px solid rgba(79,195,247,0.12)", borderTopColor:"rgba(79,195,247,0.6)", borderRadius:"50%", ["--sr-d" as string]:"20s" }}>
        <div style={{ position:"absolute", bottom:"-3px", left:"50%", width:"6px", height:"6px", background:"#4fc3f7", borderRadius:"50%", boxShadow:"0 0 10px rgba(79,195,247,0.9)", transform:"translateX(-50%)" }} />
      </div>

      {/* Inner ring */}
      <div className="spin-ring absolute" style={{ width:"44%", height:"44%", border:"0.5px solid rgba(167,139,250,0.14)", borderRightColor:"rgba(167,139,250,0.6)", borderRadius:"50%", ["--sr-d" as string]:"12s" }} />

      {/* Center card */}
      <div style={{ position:"absolute", width:"36%", height:"36%", background:"rgba(14,17,23,0.97)", border:"0.5px solid rgba(201,168,76,0.35)", borderRadius:"4px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"6px", clipPath:"polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))" }}>
        {/* <span style={{ fontSize:"1.8rem", lineHeight:1 }}>👩‍💻</span>
        <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:"var(--gold)", letterSpacing:"0.15em", textTransform:"uppercase" }}>DMP</span> */}

        <img
            src="/images/profile.png"
            alt="Dwi Maharani Purwati"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "3px",
            }}
        />
      </div>

      {/* Floating tech chips */}
      {CHIPS.map(({ label, angle, r, color }) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <div key={label} style={{ position:"absolute", left:`calc(50% + ${Math.cos(rad)} * ${r})`, top:`calc(50% + ${Math.sin(rad)} * ${r})`, transform:"translate(-50%,-50%)", fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", letterSpacing:"0.1em", textTransform:"uppercase", padding:"4px 10px", borderRadius:"3px", background:`${color}18`, border:`0.5px solid ${color}50`, color, whiteSpace:"nowrap" }}>
            {label}
          </div>
        );
      })}

      {/* Particle dots */}
      {[0,1,2,3,4,5,6,7].map(i => (
        <div key={i} className="particle" style={{ width:"3px", height:"3px", background: i%3===0?"var(--gold)":i%3===1?"#4fc3f7":"#a78bfa", left:`${25+i*7}%`, top:`${30+((i*37)%40)}%`, ["--px" as string]:`${(i%2===0?1:-1)*20}px`, ["--pd" as string]:`${2.5+i*0.4}s`, ["--pdel" as string]:`${i*0.35}s` }} />
      ))}
    </div>
  );
}

/* ── Social pills ────────────────────────────────── */
function MiniSocials() {
  const links = [
    { label:"LinkedIn", href:profile.linkedin, icon:<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
    { label:"GitHub",   href:profile.github,   icon:<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg> },
  ];
  return (
    <div className="flex items-center gap-3 mt-6 flex-wrap">
      {links.map(({ label, href, icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-1.5 rounded-[3px] transition-all duration-300"
          style={{ border:"0.5px solid var(--gold-border)", fontFamily:"var(--font-space-mono)", fontSize:"0.62rem", color:"var(--text-muted)", textDecoration:"none", letterSpacing:"0.1em", textTransform:"uppercase" }}
          onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color="var(--gold)"; el.style.borderColor="var(--gold)"; el.style.background="var(--gold-glow)"; }}
          onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.color="var(--text-muted)"; el.style.borderColor="var(--gold-border)"; el.style.background="transparent"; }}
        >
          {icon} {label}
        </a>
      ))}
      <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:"rgba(154,150,144,0.45)", letterSpacing:"0.06em" }}>
        · {profile.location}
      </span>
    </div>
  );
}

/* ── MAIN HERO ───────────────────────────────────── */
export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden w-full" aria-label="Hero — Dwi Maharani Purwati">
      <AuroraOrbs />
      <CodeRain />
      <div aria-hidden="true" className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity:0.28 }} />
      <div className="scan-line" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      {/* ── Two-column asymmetric layout ── */}
      <div className="hero-asymmetric">

        {/* LEFT — copy */}
        <div className="flex flex-col relative z-10">

          {/* Open-to-work badge */}
          <div
            className="inline-flex items-center gap-2 self-start mb-8 px-4 py-2 rounded-[3px]"
            style={{ border:"0.5px solid rgba(52,211,153,0.3)", background:"rgba(52,211,153,0.05)", animation:"fadeUp 0.7s ease both" }}
          >
            <span className="w-[7px] h-[7px] rounded-full flex-shrink-0" style={{ background:"#34d399", boxShadow:"0 0 8px rgba(52,211,153,0.8)", animation:"pulseGold 2s ease-in-out infinite" }} />
            <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.68rem", letterSpacing:"0.16em", textTransform:"uppercase", color:"#34d399" }}>Open to work</span>
            <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.6rem", color:"var(--text-muted)", marginLeft:"4px" }}>· Backend / Cloud / AI</span>
          </div>

          {/* Greeting */}
          <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.72rem", color:"var(--gold)", letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"12px", animation:"fadeUp 0.7s 0.1s ease both" }}>
            &gt; Hello, World! — Saya
          </p>

          {/* Name with glitch */}
          <h1
            className="glitch text-gold-gradient"
            data-text="Dwi Maharani"
            style={{ fontFamily:"var(--font-syne)", fontWeight:800, fontSize:"clamp(2.8rem, 6vw, 5rem)", lineHeight:1, letterSpacing:"-0.02em", marginBottom:"4px", animation:"fadeUp 0.8s 0.15s ease both" }}
          >
            Dwi Maharani
          </h1>
          <h1 style={{ fontFamily:"var(--font-syne)", fontWeight:800, fontSize:"clamp(2.8rem, 6vw, 5rem)", lineHeight:1.05, letterSpacing:"-0.02em", color:"rgba(232,230,224,0.9)", marginBottom:"28px", animation:"fadeUp 0.8s 0.2s ease both" }}>
            Purwati
            <span style={{ display:"inline-block", width:"12px", height:"12px", background:"var(--gold)", borderRadius:"50%", marginLeft:"12px", verticalAlign:"middle", boxShadow:"0 0 20px rgba(201,168,76,0.9)", animation:"pulseGold 2s ease-in-out infinite" }} />
          </h1>

          {/* Typewriter role */}
          <div style={{ animation:"fadeUp 0.8s 0.3s ease both" }}>
            <HeroTypewriter />
          </div>

          {/* Gold divider */}
          <div style={{ width:"48px", height:"1px", background:"linear-gradient(90deg,var(--gold),transparent)", margin:"20px 0", animation:"fadeUp 0.8s 0.35s ease both" }} />

          {/* Bio */}
          <p style={{ fontSize:"0.95rem", lineHeight:"1.9", color:"var(--text-muted)", maxWidth:"none", marginBottom:"32px", animation:"fadeUp 0.8s 0.4s ease both" }}>
            Lulusan{" "}
            <span style={{ color:"var(--gold)", fontWeight:700 }}>Teknologi Informasi</span>{" "}
            Politeknik Negeri Madiun. Berpengalaman membangun sistem{" "}
            <span style={{ color:"var(--gold)", fontWeight:700 }}>backend, cloud-native</span>
            {" "}dan aplikasi berbasis{" "}
            <span style={{ color:"var(--gold)", fontWeight:700 }}>AI & IoT</span>.{" "}
            <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.8rem", color:"#e8c97a", letterSpacing:"0.04em" }}>
              Distinction Graduate
            </span>
            {" "}— Bangkit Academy by Google.
          </p>

          {/* CTAs */}
          <div style={{ animation:"fadeUp 0.8s 0.5s ease both" }}>
            <HeroCTA onScrollToProjects={() => document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" })} />
          </div>

          {/* Socials */}
          <div style={{ animation:"fadeUp 0.8s 0.6s ease both" }}>
            <MiniSocials />
          </div>
        </div>

        {/* RIGHT — ring */}
        <RingVisual />
      </div>

      {/* Stats strip */}
      <div className="relative z-10 w-full" style={{ borderTop:"0.5px solid var(--gold-border)", animation:"fadeUp 0.9s 0.75s ease both" }}>
        <HeroStats />
      </div>


    </section>
  );
}
