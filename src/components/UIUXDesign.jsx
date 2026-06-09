import React, { useState } from "react";
import { Link } from "react-router";

const offerings = [
  { icon: "🔍", title: "User Research", desc: "Interviews, surveys, and usability testing to uncover real user needs.", tag: "Foundation" },
  { icon: "🗺️", title: "Information Architecture", desc: "Logical content structures and navigation flows that users intuitively understand.", tag: "Strategy" },
  { icon: "✏️", title: "Wireframing", desc: "Low-fidelity blueprints to validate layout before committing to visuals.", tag: "Design" },
  { icon: "🎨", title: "High-Fidelity Mockups", desc: "Polished, pixel-perfect screens delivered in Figma with component libraries.", tag: "Design" },
  { icon: "🔄", title: "Interactive Prototypes", desc: "Clickable prototypes to test flows with real users before development.", tag: "Validate" },
  { icon: "♿", title: "Accessibility Design", desc: "WCAG AA compliant designs ensuring inclusivity for all users.", tag: "Quality" },
];

const caseStudies = [
  { color: "#fce4ec", accent: "#c62828", emoji: "🏦", company: "FinPulse", impact: "↑ 64% task completion", type: "Banking App Redesign" },
  { color: "#e8f5e9", accent: "#2e7d32", emoji: "🛒", company: "CartSync", impact: "↑ 38% conversion rate", type: "E-Commerce UX Overhaul" },
  { color: "#e3f2fd", accent: "#1565c0", emoji: "📊", company: "DataVault", impact: "↓ 52% support tickets", type: "Dashboard Redesign" },
];

const tools = ["Figma", "FigJam", "Maze", "Hotjar", "Lottie", "Storybook", "Notion", "Zeplin"];

export default function UIUXDesign() {
  const [selected, setSelected] = useState(0);

  return (
    <div style={{ fontFamily: "sans-serif", background: "#fff", minHeight: "100vh", color: "#111" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500&display=swap');
        .ux-title { font-family: 'Syne', sans-serif; }
        .ux-body { font-family: 'Outfit', sans-serif; }
        .ux-card { border-radius: 20px; padding: 32px; border: 1px solid #ebebeb; transition: all 0.25s; cursor: default; }
        .ux-card:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.08); transform: translateY(-4px); }
        .ux-tag { display: inline-block; font-family: 'Outfit', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; padding: 3px 10px; border-radius: 4px; background: #f5f5f5; color: #666; margin-bottom: 12px; }
        .ux-btn { display: inline-block; background: #111; color: #fff; padding: 14px 40px; border-radius: 100px; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 500; border: none; cursor: pointer; transition: transform 0.2s; }
        .ux-btn:hover { transform: scale(1.03); }
        .ux-btn-ghost { display: inline-block; background: transparent; color: #111; padding: 13px 36px; border-radius: 100px; font-family: 'Outfit', sans-serif; font-size: 15px; border: 1.5px solid #ddd; cursor: pointer; transition: border-color 0.2s; }
        .ux-btn-ghost:hover { border-color: #111; }
        .cs-card { border-radius: 24px; padding: 36px; transition: transform 0.25s; cursor: pointer; }
        .cs-card:hover { transform: scale(1.02); }
        .tool-chip { display: inline-block; padding: 8px 18px; border-radius: 100px; border: 1px solid #e0e0e0; font-family: 'Outfit', sans-serif; font-size: 13px; color: #444; margin: 5px; transition: all 0.2s; }
        .tool-chip:hover { background: #111; color: #fff; border-color: #111; }
        .cursor-dot { width: 8px; height: 8px; background: #111; border-radius: 50%; display: inline-block; }
        .cursor-ring { width: 28px; height: 28px; border: 2px solid #111; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
      `}</style>

      {/* Hero */}
      <section style={{ padding: "80px 5% 0", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 40 }}>
          <div style={{ maxWidth: 600 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#f8f8f8", borderRadius: 100, padding: "8px 18px 8px 8px", marginBottom: 28 }}>
              <div className="cursor-ring"><div className="cursor-dot" /></div>
              <span className="ux-body" style={{ fontSize: 13, color: "#555" }}>Design that's felt, not just seen</span>
            </div>
            <h1 className="ux-title" style={{ fontSize: "clamp(44px, 5.5vw, 76px)", fontWeight: 800, lineHeight: 1.0, margin: "0 0 28px", letterSpacing: -2 }}>
              UI/UX<br />Design<br /><span style={{ WebkitTextStroke: "2px #111", color: "transparent" }}>Studio</span>
            </h1>
            <p className="ux-body" style={{ fontSize: 17, lineHeight: 1.8, color: "#666", maxWidth: 440, marginBottom: 36 }}>
              We design interfaces that feel effortless — grounded in research, refined through iteration, and validated with real users.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="ux-btn">Book a Discovery Call</button>
              <button className="ux-btn-ghost">View Process ↓</button>
            </div>
          </div>

          {/* Floating UI preview */}
          <div style={{ position: "relative", width: 340, flexShrink: 0 }}>
            <div style={{ background: "#f8f8f8", borderRadius: 24, padding: 24, position: "relative" }}>
              {/* Mock phone */}
              <div style={{ background: "#fff", borderRadius: 20, padding: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.12)", border: "1px solid #ebebeb" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16 }}>Dashboard</div>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🔔</div>
                </div>
                <div style={{ background: "#111", borderRadius: 16, padding: 16, color: "#fff", marginBottom: 16 }}>
                  <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 6 }}>Total Revenue</div>
                  <div style={{ fontSize: 28, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>$84,231</div>
                  <div style={{ fontSize: 12, color: "#4caf50", marginTop: 4 }}>↑ 12.4% this month</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[["📦","Orders","1,284"],["👥","Users","9,431"],["⭐","Rating","4.9"],["🔄","Returns","2.1%"]].map(([e,l,v]) => (
                    <div key={l} style={{ background: "#f8f8f8", borderRadius: 12, padding: 12 }}>
                      <div style={{ fontSize: 20, marginBottom: 4 }}>{e}</div>
                      <div style={{ fontSize: 11, color: "#888" }}>{l}</div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Floating annotation */}
            <div style={{ position: "absolute", top: 12, right: -20, background: "#fce4ec", borderRadius: 12, padding: "8px 14px", fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "#c62828", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", whiteSpace: "nowrap" }}>
              ← Accessibility A+
            </div>
            <div style={{ position: "absolute", bottom: 30, left: -24, background: "#e8f5e9", borderRadius: 12, padding: "8px 14px", fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "#2e7d32", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", whiteSpace: "nowrap" }}>
              User tested ✓
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: "#111", padding: "32px 5%", marginTop: 60 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 24 }}>
          {[["200+", "Products Designed"], ["94%", "Client Retention"], ["48hrs", "Wireframe Turnaround"], ["5★", "Clutch Rating"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div className="ux-title" style={{ fontSize: 36, fontWeight: 800, color: "#fff" }}>{n}</div>
              <div className="ux-body" style={{ fontSize: 13, color: "#888", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Offerings */}
      <section style={{ padding: "80px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <h2 className="ux-title" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8, letterSpacing: -1 }}>What We Offer</h2>
        <p className="ux-body" style={{ color: "#777", marginBottom: 40 }}>End-to-end UX design from research to ready-to-ship assets.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {offerings.map((o, i) => (
            <div key={i} className="ux-card">
              <div className="ux-tag">{o.tag}</div>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{o.icon}</div>
              <h3 className="ux-title" style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{o.title}</h3>
              <p className="ux-body" style={{ fontSize: 14, color: "#666", lineHeight: 1.7 }}>{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section style={{ padding: "60px 5%", background: "#fafafa" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="ux-title" style={{ fontSize: 32, fontWeight: 800, marginBottom: 32, letterSpacing: -1 }}>Impact Stories</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {caseStudies.map((c, i) => (
              <div key={i} className="cs-card" style={{ background: c.color }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{c.emoji}</div>
                <div className="ux-body" style={{ fontSize: 12, color: c.accent, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{c.type}</div>
                <div className="ux-title" style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>{c.company}</div>
                <div className="ux-title" style={{ fontSize: 28, fontWeight: 800, color: c.accent }}>{c.impact}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section style={{ padding: "60px 5%", maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <h2 className="ux-title" style={{ fontSize: 28, fontWeight: 800, marginBottom: 28, letterSpacing: -0.5 }}>Tools We Master</h2>
        <div>{tools.map(t => <span key={t} className="tool-chip">{t}</span>)}</div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 5%", textAlign: "center", background: "#111" }}>
        <h2 className="ux-title" style={{ fontSize: 42, fontWeight: 800, color: "#fff", marginBottom: 16, letterSpacing: -1 }}>
          Let's design<br />something great.
        </h2>
        <p className="ux-body" style={{ color: "#888", fontSize: 16, marginBottom: 32 }}>Your users deserve better. Let's give it to them.</p>
        <Link to="/pricing">
          <button className="ux-btn" style={{ background: "#fff", color: "#111", fontSize: 16, padding: "16px 52px" }}>Start Free Trial</button>
        </Link>
      </section>
    </div>
  );
}