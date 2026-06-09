import React, { useState } from "react";
import { Link } from "react-router";
 
const services = [
  {
    icon: "🎨",
    title: "Landing Page Design",
    desc: "High-converting, visually stunning landing pages tailored to your brand.",
    price: "$299",
  },
  {
    icon: "🖥️",
    title: "Corporate Website",
    desc: "Professional multi-page websites that establish authority and trust.",
    price: "$799",
  },
  {
    icon: "🛒",
    title: "E-Commerce Store",
    desc: "Full-featured online stores with seamless checkout experiences.",
    price: "$1,199",
  },
  {
    icon: "📐",
    title: "Custom CMS Theme",
    desc: "Bespoke WordPress or Webflow themes built from scratch.",
    price: "$499",
  },
  {
    icon: "⚡",
    title: "Speed Optimization",
    desc: "Blazing fast load times with Core Web Vitals improvements.",
    price: "$199",
  },
  {
    icon: "♿",
    title: "Accessibility Audit",
    desc: "WCAG-compliant redesigns for inclusive digital experiences.",
    price: "$249",
  },
];
 
const steps = [
  { num: "01", label: "Discovery", desc: "We learn your brand, goals, and audience." },
  { num: "02", label: "Wireframe", desc: "Structural blueprints before any visuals." },
  { num: "03", label: "Design", desc: "High-fidelity mockups in Figma." },
  { num: "04", label: "Deliver", desc: "Clean, responsive code handed off to you." },
];
 
export default function WebDesign() {
  const [hovered, setHovered] = useState(null);
 
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#fafaf8", minHeight: "100vh", color: "#1a1a1a" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        .wd-hero { font-family: 'Playfair Display', serif; }
        .wd-body { font-family: 'DM Sans', sans-serif; }
        .wd-card { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: default; }
        .wd-card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
        .wd-tag { display: inline-block; background: #e8f5e9; color: #2e7d32; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; padding: 4px 12px; border-radius: 20px; font-family: 'DM Sans', sans-serif; font-weight: 500; }
        .wd-btn-primary { background: #1a1a1a; color: #fff; border: none; padding: 14px 36px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500; border-radius: 4px; cursor: pointer; transition: background 0.2s; letter-spacing: 0.5px; }
        .wd-btn-primary:hover { background: #333; }
        .wd-btn-outline { background: transparent; color: #1a1a1a; border: 1.5px solid #1a1a1a; padding: 13px 32px; font-family: 'DM Sans', sans-serif; font-size: 15px; border-radius: 4px; cursor: pointer; transition: all 0.2s; }
        .wd-btn-outline:hover { background: #1a1a1a; color: #fff; }
        .step-num { font-family: 'Playfair Display', serif; font-size: 56px; font-style: italic; color: #e0e0d8; line-height: 1; }
      `}</style>
 
      {/* Hero */}
      <section style={{ padding: "80px 5% 60px", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <span className="wd-tag">Web Design</span>
          <h1 className="wd-hero" style={{ fontSize: "clamp(42px, 5vw, 68px)", lineHeight: 1.1, margin: "20px 0 24px", fontWeight: 700 }}>
            Websites That<br /><em style={{ fontStyle: "italic", color: "#4caf50" }}>Actually Convert</em>
          </h1>
          <p className="wd-body" style={{ fontSize: 17, lineHeight: 1.8, color: "#555", maxWidth: 440, marginBottom: 36 }}>
            We craft pixel-perfect, fast-loading websites that turn visitors into customers — with design that respects both aesthetics and function.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <button className="wd-btn-primary">Get a Free Quote</button>
            <button className="wd-btn-outline">See Portfolio</button>
          </div>
          <div className="wd-body" style={{ marginTop: 40, display: "flex", gap: 40 }}>
            {[["150+", "Sites Built"], ["98%", "Client Satisfaction"], ["4.9★", "Average Rating"]].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#1a1a1a" }}>{val}</div>
                <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ background: "linear-gradient(135deg, #f1f8e9 0%, #e8f5e9 100%)", borderRadius: 20, padding: 40, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, background: "#4caf50", borderRadius: "50%", opacity: 0.1 }} />
            <div style={{ position: "absolute", bottom: 20, left: -10, width: 80, height: 80, background: "#1a1a1a", borderRadius: "50%", opacity: 0.05 }} />
            <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                {["#ff6b6b","#ffd93d","#6bcb77"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
              </div>
              <div style={{ height: 12, background: "#e0e0e0", borderRadius: 6, marginBottom: 8, width: "70%" }} />
              <div style={{ height: 8, background: "#f0f0f0", borderRadius: 4, marginBottom: 6, width: "90%" }} />
              <div style={{ height: 8, background: "#f0f0f0", borderRadius: 4, marginBottom: 16, width: "60%" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[0,1,2,3].map(i => <div key={i} style={{ height: 60, background: i === 0 ? "#e8f5e9" : "#f5f5f5", borderRadius: 8 }} />)}
              </div>
              <div style={{ marginTop: 12, height: 32, background: "#1a1a1a", borderRadius: 6, width: "40%" }} />
            </div>
          </div>
        </div>
      </section>
 
      {/* Services Grid */}
      <section style={{ padding: "60px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 className="wd-hero" style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>What We Design</h2>
          <p className="wd-body" style={{ color: "#777", fontSize: 16 }}>Every project is approached with fresh eyes and strategic thinking.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {services.map((s, i) => (
            <div key={i} className="wd-card" style={{ background: "#fff", border: "1px solid #ebebeb", borderRadius: 16, padding: 32 }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <h3 className="wd-hero" style={{ fontSize: 20, fontWeight: 700 }}>{s.title}</h3>
                <span className="wd-body" style={{ color: "#4caf50", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap", marginLeft: 8 }}>from {s.price}</span>
              </div>
              <p className="wd-body" style={{ color: "#666", fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
 
      {/* Process */}
      <section style={{ background: "#1a1a1a", padding: "80px 5%", color: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="wd-hero" style={{ fontSize: 36, fontWeight: 700, marginBottom: 48, textAlign: "center" }}>Our Design Process</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 40 }}>
            {steps.map((s, i) => (
              <div key={i}>
                <div className="step-num">{s.num}</div>
                <h3 className="wd-hero" style={{ fontSize: 22, fontWeight: 700, margin: "8px 0 10px" }}>{s.label}</h3>
                <p className="wd-body" style={{ color: "#aaa", fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* CTA */}
      <section style={{ padding: "80px 5%", textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
        <h2 className="wd-hero" style={{ fontSize: 40, fontWeight: 700, marginBottom: 16 }}>Ready to redesign?</h2>
        <p className="wd-body" style={{ color: "#666", fontSize: 16, marginBottom: 32, lineHeight: 1.8 }}>
          Let's build something you'll be proud to show off. Start with a free consultation — no strings attached.
        </p>
        <Link to="/pricing">
          <button className="wd-btn-primary" style={{ fontSize: 16, padding: "16px 48px" }}>Start Free Trial</button>
        </Link>
      </section>
    </div>
  );
}