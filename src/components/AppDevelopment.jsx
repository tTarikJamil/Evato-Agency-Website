import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router";

const techStack = [
  { name: "React Native", icon: "⚛️", type: "Mobile" },
  { name: "Flutter", icon: "🐦", type: "Mobile" },
  { name: "Next.js", icon: "▲", type: "Web App" },
  { name: "Node.js", icon: "🟢", type: "Backend" },
  { name: "Firebase", icon: "🔥", type: "Backend" },
  { name: "AWS", icon: "☁️", type: "Cloud" },
  { name: "PostgreSQL", icon: "🐘", type: "Database" },
  { name: "GraphQL", icon: "◆", type: "API" },
  { name: "TypeScript", icon: "🔷", type: "Language" },
  { name: "Docker", icon: "🐳", type: "DevOps" },
  { name: "Redis", icon: "🔴", type: "Cache" },
  { name: "Kubernetes", icon: "⚙️", type: "DevOps" },
];

const packages = [
  {
    name: "Starter",
    price: "$2,499",
    period: "one-time",
    color: "#e3f2fd",
    accent: "#1565c0",
    features: ["MVP app (iOS or Android)", "5 core screens", "REST API integration", "3 months support"],
  },
  {
    name: "Growth",
    price: "$5,999",
    period: "one-time",
    color: "#0d47a1",
    accent: "#fff",
    highlight: true,
    features: ["iOS + Android", "Up to 15 screens", "Custom backend", "Push notifications", "6 months support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "quote",
    color: "#e8eaf6",
    accent: "#283593",
    features: ["Full-scale app suite", "Dedicated team", "CI/CD pipeline", "Analytics dashboard", "12 months support"],
  },
];

const apps = [
  { emoji: "🛍️", name: "ShopEase", cat: "E-Commerce", rating: "4.8" },
  { emoji: "🏋️", name: "FitTrack Pro", cat: "Health & Fitness", rating: "4.9" },
  { emoji: "📚", name: "LearnLoop", cat: "Education", rating: "4.7" },
  { emoji: "🚗", name: "RideSwift", cat: "Transportation", rating: "4.8" },
];

// ── Typewriter animated code block ──────────────────────────────────────────
const codeLines = [
  { text: "// Your next big app starts here", type: "comment" },
  { text: "const app = await buildApp({", type: "mixed", parts: [
    { text: "const", cls: "c-keyword" }, { text: " app = " },
    { text: "await", cls: "c-keyword" }, { text: " " },
    { text: "buildApp", cls: "c-func" }, { text: "({" }
  ]},
  { text: '  platform: ["iOS", "Android"],', type: "mixed", parts: [
    { text: "  platform: [" },
    { text: '"iOS"', cls: "c-string" }, { text: ", " },
    { text: '"Android"', cls: "c-string" }, { text: "]," }
  ]},
  { text: '  timeline: "8 weeks",', type: "mixed", parts: [
    { text: "  timeline: " },
    { text: '"8 weeks"', cls: "c-string" }, { text: "," }
  ]},
  { text: '  quality: "production",', type: "mixed", parts: [
    { text: "  quality: " },
    { text: '"production"', cls: "c-string" }, { text: "," }
  ]},
  { text: "  support: true", type: "mixed", parts: [
    { text: "  support: " },
    { text: "true", cls: "c-num" }
  ]},
  { text: "});", type: "plain" },
  { text: "", type: "empty" },
  { text: "console.log(app.status);", type: "mixed", parts: [
    { text: "console", cls: "c-func" }, { text: ".log(app.status);" }
  ]},
  { text: '// → "Shipped 🚀"', type: "comment" },
];

function TypewriterCode() {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor(v => !v), 530);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    if (currentLine >= codeLines.length) { setDone(true); return; }
    const line = codeLines[currentLine];
    const fullText = line.text;
    if (currentChar < fullText.length) {
      const delay = line.type === "comment" ? 18 : line.type === "empty" ? 0 : 22;
      const t = setTimeout(() => setCurrentChar(c => c + 1), delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayedLines(prev => [...prev, { ...line, rendered: fullText }]);
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, line.type === "empty" ? 80 : 120);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar]);

  const renderLine = (line, partial) => {
    const text = partial !== undefined ? line.text.slice(0, partial) : line.text;
    if (line.type === "comment") return <span style={{ color: "#8b949e" }}>{text}</span>;
    if (line.type === "plain") return <span style={{ color: "#e6edf3" }}>{text}</span>;
    if (line.type === "empty") return <span>&nbsp;</span>;
    if (line.type === "mixed" && line.parts) {
      let charCount = 0;
      const maxChars = partial !== undefined ? partial : Infinity;
      return (
        <span>
          {line.parts.map((part, i) => {
            if (charCount >= maxChars) return null;
            const available = maxChars - charCount;
            const shown = part.text.slice(0, available);
            charCount += part.text.length;
            const style = part.cls === "c-keyword" ? { color: "#ff7b72" }
              : part.cls === "c-func" ? { color: "#d2a8ff" }
              : part.cls === "c-string" ? { color: "#a5d6ff" }
              : part.cls === "c-num" ? { color: "#79c0ff" }
              : { color: "#e6edf3" };
            return <span key={i} style={style}>{shown}</span>;
          })}
        </span>
      );
    }
    return <span style={{ color: "#e6edf3" }}>{text}</span>;
  };

  return (
    <div style={{
      background: "#0d1117", borderRadius: 16, padding: 28, color: "#e6edf3",
      fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.9,
      boxShadow: "0 24px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)",
      position: "relative", overflow: "hidden"
    }}>
      {/* Top glow */}
      <div style={{ position: "absolute", top: 0, left: "30%", right: "30%", height: 1, background: "linear-gradient(90deg, transparent, rgba(100,160,255,0.4), transparent)" }} />
      {/* Window dots */}
      <div style={{ display: "flex", gap: 7, marginBottom: 20 }}>
        {["#ff5f57", "#ffbd2e", "#28ca41"].map((c, i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c, boxShadow: `0 0 6px ${c}88` }} />
        ))}
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#444", fontFamily: "sans-serif" }}>app.js</span>
      </div>
      {/* Rendered lines */}
      <pre style={{ margin: 0, overflowX: "auto" }}>
        {displayedLines.map((line, i) => (
          <div key={i} style={{ minHeight: "1.9em" }}>
            <span style={{ color: "#3a3a4a", userSelect: "none", marginRight: 16, fontSize: 11 }}>
              {String(i + 1).padStart(2, " ")}
            </span>
            {renderLine(line)}
          </div>
        ))}
        {/* Currently typing line */}
        {!done && currentLine < codeLines.length && (
          <div style={{ minHeight: "1.9em" }}>
            <span style={{ color: "#3a3a4a", userSelect: "none", marginRight: 16, fontSize: 11 }}>
              {String(displayedLines.length + 1).padStart(2, " ")}
            </span>
            {renderLine(codeLines[currentLine], currentChar)}
            <span style={{
              display: "inline-block", width: 2, height: "1em",
              background: showCursor ? "#58a6ff" : "transparent",
              verticalAlign: "text-bottom", marginLeft: 1,
              boxShadow: showCursor ? "0 0 8px #58a6ff" : "none",
              transition: "background 0.1s"
            }} />
          </div>
        )}
        {done && (
          <div style={{ minHeight: "1.9em" }}>
            <span style={{ color: "#3a3a4a", userSelect: "none", marginRight: 16, fontSize: 11 }}>
              {String(codeLines.length + 1).padStart(2, " ")}
            </span>
            <span style={{
              display: "inline-block", width: 2, height: "1em",
              background: showCursor ? "#58a6ff" : "transparent",
              verticalAlign: "text-bottom",
              boxShadow: showCursor ? "0 0 8px #58a6ff" : "none",
            }} />
          </div>
        )}
      </pre>
    </div>
  );
}

// ── Infinite auto-sliding tech stack carousel ────────────────────────────────
function TechCarousel() {
  // Duplicate for seamless loop
  const items = [...techStack, ...techStack];

  return (
    <div style={{ overflow: "hidden", position: "relative", padding: "8px 0" }}>
      {/* Left fade */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 80, background: "linear-gradient(to right, #fff, transparent)", zIndex: 2, pointerEvents: "none" }} />
      {/* Right fade */}
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 80, background: "linear-gradient(to left, #fff, transparent)", zIndex: 2, pointerEvents: "none" }} />

      <div style={{
        display: "flex", gap: 16,
        animation: "slide-infinite 28s linear infinite",
        width: "max-content",
      }}>
        {items.map((t, i) => (
          <div key={i} style={{
            flexShrink: 0, width: 140,
            background: "#fff", border: "1.5px solid #e1e4e8", borderRadius: 16,
            padding: "20px 16px", textAlign: "center",
            transition: "all 0.25s",
            cursor: "default",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "#0d47a1";
            e.currentTarget.style.boxShadow = "0 0 0 4px rgba(13,71,161,0.07)";
            e.currentTarget.style.transform = "translateY(-4px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "#e1e4e8";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.transform = "translateY(0)";
          }}>
            <div style={{ fontSize: 30, marginBottom: 10 }}>{t.icon}</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 13, marginBottom: 4, color: "#0d1117" }}>{t.name}</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#0d47a1", fontWeight: 500 }}>{t.type}</div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slide-infinite {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function AppDevelopment() {
  return (
    <div style={{ fontFamily: "sans-serif", background: "#f8f9ff", minHeight: "100vh", color: "#0d1117" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .ad-hero { font-family: 'Space Grotesk', sans-serif; }
        .ad-mono { font-family: 'JetBrains Mono', monospace; }
        .ad-pill { display: inline-flex; align-items: center; gap: 6px; background: #e3f2fd; color: #0d47a1; border-radius: 20px; padding: 5px 14px; font-size: 12px; font-weight: 500; }
        .ad-btn { background: linear-gradient(135deg, #0d47a1, #1565c0); color: #fff; border: none; padding: 15px 40px; border-radius: 10px; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 15px; cursor: pointer; transition: opacity 0.2s; letter-spacing: 0.3px; }
        .ad-btn:hover { opacity: 0.9; }
        .ad-app-card { transition: all 0.25s ease; border: 1.5px solid #e1e4e8; background: #fff; border-radius: 16px; padding: 28px; display: flex; gap: 16px; align-items: center; }
        .ad-app-card:hover { border-color: #0d47a1; box-shadow: 0 0 0 4px rgba(13,71,161,0.06); transform: translateY(-3px); }
      `}</style>

      {/* Hero */}
      <section style={{ padding: "80px 5% 60px", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <div className="ad-pill" style={{ marginBottom: 20 }}>
            <span>⚡</span><span className="ad-mono" style={{ fontSize: 11 }}>v2.0 · App Development</span>
          </div>
          <h1 className="ad-hero" style={{ fontSize: "clamp(38px, 4.5vw, 62px)", fontWeight: 700, lineHeight: 1.1, marginBottom: 20 }}>
            Build Apps That<br />
            <span style={{ background: "linear-gradient(90deg, #0d47a1, #42a5f5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Users Love
            </span>
          </h1>
          <p className="ad-hero" style={{ color: "#57606a", fontSize: 17, lineHeight: 1.8, maxWidth: 440, marginBottom: 36, fontWeight: 400 }}>
            From idea to App Store in weeks. We build performant, scalable mobile and web applications with modern tech stacks.
          </p>
          <div style={{ display: "flex", gap: 14 }}>
            <button className="ad-btn">Start Building →</button>
            <Link to="/blogs" style={{ display: "flex", alignItems: "center", gap: 8, color: "#0d47a1", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
              See Case Studies ↗
            </Link>
          </div>
        </div>

        {/* Animated typewriter code block */}
        <TypewriterCode />
      </section>

      {/* Tech Stack — infinite auto-sliding carousel */}
      <section style={{ padding: "60px 5%", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="ad-hero" style={{ fontSize: 30, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>Our Tech Stack</h2>
          <p className="ad-hero" style={{ textAlign: "center", color: "#777", marginBottom: 40, fontSize: 15 }}>Battle-tested tools for every layer of your product</p>
          <TechCarousel />
        </div>
      </section>

      {/* Portfolio Snippets */}
      <section style={{ padding: "60px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <h2 className="ad-hero" style={{ fontSize: 30, fontWeight: 700, marginBottom: 32 }}>Apps We've Built</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {apps.map((app, i) => (
            <div key={i} className="ad-app-card">
              <div style={{ fontSize: 40, background: "#f0f6ff", borderRadius: 12, padding: "12px 14px", flexShrink: 0 }}>{app.emoji}</div>
              <div>
                <div className="ad-hero" style={{ fontWeight: 700, fontSize: 17 }}>{app.name}</div>
                <div style={{ fontSize: 12, color: "#888", margin: "3px 0" }}>{app.cat}</div>
                <div className="ad-mono" style={{ fontSize: 12, color: "#0d47a1", fontWeight: 500 }}>★ {app.rating} rating</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: "60px 5%", background: "#f0f6ff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 className="ad-hero" style={{ fontSize: 30, fontWeight: 700, textAlign: "center", marginBottom: 40 }}>Simple Pricing</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {packages.map((pkg, i) => (
              <div key={i} style={{
                background: pkg.highlight ? pkg.color : "#fff",
                borderRadius: 20, padding: 36,
                border: pkg.highlight ? "none" : "1.5px solid #e1e4e8",
                boxShadow: pkg.highlight ? "0 20px 60px rgba(13,71,161,0.25)" : "none",
                position: "relative",
                transform: pkg.highlight ? "scale(1.04)" : "scale(1)",
              }}>
                {pkg.highlight && (
                  <div className="ad-mono" style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#42a5f5", color: "#fff", fontSize: 11, padding: "4px 16px", borderRadius: 20, whiteSpace: "nowrap" }}>
                    MOST POPULAR
                  </div>
                )}
                <div className="ad-hero" style={{ fontWeight: 700, fontSize: 20, color: pkg.highlight ? "#fff" : "#0d1117", marginBottom: 8 }}>{pkg.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 24 }}>
                  <span className="ad-hero" style={{ fontSize: 40, fontWeight: 700, color: pkg.highlight ? "#fff" : "#0d47a1" }}>{pkg.price}</span>
                  <span style={{ color: pkg.highlight ? "rgba(255,255,255,0.7)" : "#888", fontSize: 14 }}>{pkg.period}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
                  {pkg.features.map((f, j) => (
                    <li key={j} className="ad-hero" style={{ color: pkg.highlight ? "rgba(255,255,255,0.9)" : "#444", fontSize: 14, padding: "6px 0", borderBottom: `1px solid ${pkg.highlight ? "rgba(255,255,255,0.1)" : "#f0f0f0"}` }}>
                      ✓ {f}
                    </li>
                  ))}
                </ul>
                <button style={{ width: "100%", padding: "13px 0", borderRadius: 10, border: pkg.highlight ? "none" : "1.5px solid #0d47a1", background: pkg.highlight ? "rgba(255,255,255,0.15)" : "transparent", color: pkg.highlight ? "#fff" : "#0d47a1", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 5%", textAlign: "center" }}>
        <h2 className="ad-hero" style={{ fontSize: 38, fontWeight: 700, marginBottom: 16 }}>Have an app idea?</h2>
        <p className="ad-hero" style={{ color: "#666", fontSize: 16, marginBottom: 32 }}>Let's turn your concept into a product people can't put down.</p>
        <Link to="/pricing">
          <button className="ad-btn" style={{ fontSize: 16, padding: "16px 52px" }}>Start Free Trial</button>
        </Link>
      </section>
    </div>
  );
}