"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { profile } from "@/data/portfolio";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: profile.linkedin,
    color: "#4fc3f7",
    detail: "linkedin.com/in/dwmhrani",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: profile.github,
    color: "#a78bfa",
    detail: "github.com/dwmhranii",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:" + profile.email,
    color: "var(--gold)",
    detail: profile.email,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    href: "tel:" + profile.phone,
    color: "#34d399",
    detail: profile.phone,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45a2 2 0 0 1 2-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
] as const;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [contactPurpose, setContactPurpose] = useState<"project" | "hire">("project");

  const handleSend = () => {
    if (contactPurpose === "project") {
      // Send via WhatsApp
      const formattedPhone = "6285704404348"; // 085704404348 formatted for WhatsApp
      const text = encodeURIComponent(
        `Halo Kak Dwi Maharani,\n\nSaya ${form.name} (${form.email})\n\nPesan:\n${form.message}`
      );
      window.open(`https://wa.me/${formattedPhone}?text=${text}`, "_blank");
    } else {
      // Send via Email (mailto)
      const subject = encodeURIComponent("Portfolio Contact (Hire) — " + form.name);
      const body = encodeURIComponent("Name: " + form.name + "\nEmail: " + form.email + "\n\n" + form.message);
      window.open("mailto:" + profile.email + "?subject=" + subject + "&body=" + body, "_blank");
    }
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputBase: React.CSSProperties = {
    width: "100%",
    background: "rgba(8,10,15,0.8)",
    border: "0.5px solid var(--gold-border)",
    color: "var(--text)",
    fontFamily: "var(--font-space-mono)",
    fontSize: "0.82rem",
    padding: "12px 16px",
    borderRadius: "3px",
    outline: "none",
    caretColor: "var(--gold)",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "var(--gold)";
    e.target.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.08)";
  };
  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "var(--gold-border)";
    e.target.style.boxShadow = "none";
  };

  return (
    <SectionWrapper id="contact">
      <div data-reveal>
        <SectionHeader
          label="Get In Touch"
          titlePlain="Let's"
          titleGold="Connect"
          subtitle="Terbuka untuk peluang baru di bidang backend, cloud engineering, maupun AI/ML."
        />
      </div>

      <div data-reveal className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* ── LEFT: info + social links ── */}
        <div>
          <p style={{ fontSize:"0.9rem", lineHeight:"1.85", color:"var(--text-muted)", marginBottom:"28px" }}>
            Kamu bisa menghubungiku melalui email, LinkedIn, atau isi form di sebelah kanan — aku akan membalas dalam{" "}
            <span style={{ color:"var(--gold)", fontWeight:600 }}>24 jam</span>.
          </p>

          <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
            {SOCIALS.map(({ label, href, icon, detail, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{ display:"flex", alignItems:"center", gap:"14px", padding:"14px 18px", background:"var(--dark-card)", border:"0.5px solid var(--gold-border)", borderRadius:"3px", textDecoration:"none", transition:"all 0.3s ease" }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = color === "var(--gold)" ? "rgba(201,168,76,0.5)" : color + "60";
                  el.style.background = color === "var(--gold)" ? "rgba(201,168,76,0.04)" : color + "08";
                  el.style.transform = "translateX(6px)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--gold-border)";
                  el.style.background = "var(--dark-card)";
                  el.style.transform = "translateX(0)";
                }}
              >
                {/* Icon box */}
                <div style={{ width:"40px", height:"40px", borderRadius:"3px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, background: color === "var(--gold)" ? "rgba(201,168,76,0.12)" : color + "15", border:`0.5px solid ${color === "var(--gold)" ? "rgba(201,168,76,0.3)" : color + "40"}`, color }}>
                  {icon}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontFamily:"var(--font-syne)", fontWeight:600, fontSize:"0.88rem", color:"var(--text)" }}>{label}</p>
                  <p style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.68rem", color:"var(--text-muted)", marginTop:"2px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{detail}</p>
                </div>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color:"var(--text-muted)", flexShrink:0 }}>
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            ))}
          </div>

          {/* Location + availability chip */}
          <div style={{ marginTop:"24px", display:"flex", gap:"10px", flexWrap:"wrap" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"6px", padding:"8px 14px", background:"var(--dark-card)", border:"0.5px solid var(--gold-border)", borderRadius:"3px" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"var(--text-muted)", letterSpacing:"0.08em" }}>
                {profile.location}
              </span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"6px", padding:"8px 14px", background:"rgba(52,211,153,0.05)", border:"0.5px solid rgba(52,211,153,0.25)", borderRadius:"3px" }}>
              <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#34d399", flexShrink:0, boxShadow:"0 0 8px rgba(52,211,153,0.7)" }} />
              <span style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.65rem", color:"#34d399", letterSpacing:"0.08em" }}>
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* ── RIGHT: contact form ── */}
        <div
          style={{
            background:"var(--dark-card)",
            border:"0.5px solid var(--gold-border)",
            borderRadius:"3px",
            padding:"28px",
            position:"relative",
            overflow:"hidden",
            clipPath:"polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,22px 100%,0 calc(100% - 22px))",
          }}
        >
          {/* Top shimmer */}
          <div style={{ position:"absolute", top:0, left:"20%", right:"20%", height:"1px", background:"linear-gradient(90deg,transparent,var(--gold),transparent)", opacity:.5 }} />

          <h3 style={{ fontFamily:"var(--font-syne)", fontWeight:700, fontSize:"1rem", color:"var(--text)", marginBottom:"16px" }}>
            Kirim Pesan
          </h3>

          {/* Intuitive purpose toggle selector */}
          <div
            className="flex p-0.5 rounded-[4px] mb-6"
            style={{
              background: "rgba(8,10,15,0.7)",
              border: "0.5px solid var(--gold-border)",
              width: "fit-content",
            }}
          >
            <button
              suppressHydrationWarning
              onClick={() => setContactPurpose("project")}
              className="font-mono text-[0.6rem] tracking-[0.08em] uppercase px-4 py-2 rounded-[3px] transition-all duration-300"
              style={{
                background: contactPurpose === "project" ? "rgba(201,168,76,0.12)" : "transparent",
                border: contactPurpose === "project" ? "0.5px solid rgba(201,168,76,0.4)" : "0.5px solid transparent",
                color: contactPurpose === "project" ? "var(--gold)" : "var(--text-muted)",
                cursor: "pointer",
              }}
            >
              💬 Tanya Project
            </button>
            <button
              suppressHydrationWarning
              onClick={() => setContactPurpose("hire")}
              className="font-mono text-[0.6rem] tracking-[0.08em] uppercase px-4 py-2 rounded-[3px] transition-all duration-300"
              style={{
                background: contactPurpose === "hire" ? "rgba(201,168,76,0.12)" : "transparent",
                border: contactPurpose === "hire" ? "0.5px solid rgba(201,168,76,0.4)" : "0.5px solid transparent",
                color: contactPurpose === "hire" ? "var(--gold)" : "var(--text-muted)",
                cursor: "pointer",
              }}
            >
              💼 Hire Me
            </button>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
            {/* Name */}
            <div>
              <label style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.62rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--gold)", display:"block", marginBottom:"8px" }}>Nama</label>
              <input suppressHydrationWarning type="text" placeholder="Nama lengkapmu" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={inputBase} onFocus={focusStyle} onBlur={blurStyle} />
            </div>

            {/* Email */}
            <div>
              <label style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.62rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--gold)", display:"block", marginBottom:"8px" }}>Email</label>
              <input suppressHydrationWarning type="email" placeholder="email@kamu.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={inputBase} onFocus={focusStyle} onBlur={blurStyle} />
            </div>

            {/* Message */}
            <div>
              <label style={{ fontFamily:"var(--font-space-mono)", fontSize:"0.62rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--gold)", display:"block", marginBottom:"8px" }}>Pesan</label>
              <textarea
                suppressHydrationWarning
                rows={5}
                placeholder="Ceritakan proyekmu atau posisi yang ingin didiskusikan..."
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                style={{ ...inputBase, resize:"none" }}
                onFocus={focusStyle}
                onBlur={blurStyle}
              />
            </div>

            {/* Submit */}
            <button
              suppressHydrationWarning
              onClick={handleSend}
              disabled={!form.name || !form.email || !form.message}
              style={{
                width:"100%",
                padding:"14px",
                fontFamily:"var(--font-syne)",
                fontWeight:700,
                fontSize:"0.82rem",
                letterSpacing:"0.1em",
                textTransform:"uppercase",
                background: sent
                  ? "linear-gradient(135deg,#34d399,#10b981)"
                  : "linear-gradient(135deg,var(--gold-light),var(--gold))",
                color:"#080a0f",
                border:"none",
                cursor:"pointer",
                borderRadius:"3px",
                clipPath:"polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))",
                transition:"all 0.3s ease",
                opacity: (!form.name || !form.email || !form.message) ? 0.45 : 1,
              }}
              onMouseEnter={e => {
                if (form.name && form.email && form.message)
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 28px rgba(201,168,76,0.35)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              {sent
                ? (contactPurpose === "project" ? "✓ Membuka WhatsApp..." : "✓ Membuka Email...")
                : (contactPurpose === "project" ? "Kirim via WhatsApp 💬" : "Kirim via Email ✉️")}
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
