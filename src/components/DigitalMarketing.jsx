import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router";

const channels = [
  { icon: "🔍", name: "SEO", color: "#fff3e0", accent: "#e65100", desc: "Rank #1 on Google with technical SEO, content strategy, and link building." },
  { icon: "💰", name: "Paid Ads", color: "#fce4ec", accent: "#b71c1c", desc: "Google Ads & Meta campaigns that maximize ROAS and drive qualified traffic." },
  { icon: "📧", name: "Email Marketing", color: "#e8f5e9", accent: "#1b5e20", desc: "Automated sequences and newsletters that nurture leads into loyal customers." },
  { icon: "📱", name: "Social Media", color: "#e3f2fd", accent: "#0d47a1", desc: "Consistent, engaging content across platforms that builds community." },
  { icon: "✍️", name: "Content Marketing", color: "#f3e5f5", accent: "#4a148c", desc: "Strategic blog posts, videos, and guides that establish your authority." },
  { icon: "📊", name: "Analytics & CRO", color: "#e0f7fa", accent: "#006064", desc: "Data-driven decisions using GA4, heatmaps, and A/B testing to lift conversions." },
];

const metrics = [
  { val: "3.2×", label: "Average ROAS",           num: 3.2,  suffix: "×",  decimals: 1 },
  { val: "↑87%", label: "Organic traffic increase", num: 87,   suffix: "%",  prefix: "↑", decimals: 0 },
  { val: "$12M+", label: "Ad spend managed",        num: 12,   suffix: "M+", prefix: "$", decimals: 0 },
  { val: "120+",  label: "Brands grown",            num: 120,  suffix: "+",  decimals: 0 },
];

const testimonials = [
  { name: "Sarah K.", role: "CEO, NexaShop",   text: "Our organic traffic tripled in 6 months. The team really understands what it takes to grow.", stars: 5 },
  { name: "James T.", role: "CMO, Limestack",  text: "Their paid ads strategy cut our cost-per-acquisition in half. Incredible ROI.", stars: 5 },
  { name: "Priya M.", role: "Founder, GreenLeaf", text: "From zero to 50K email subscribers in a year. These folks know their stuff.", stars: 5 },
];

const perfChannels = [
  ["SEO", 88],
  ["Paid Ads", 94],
  ["Email", 76],
  ["Social Media", 70],
  ["Content", 82],
];

// ── useCountUp: animates a number from 0 → target when `start` = true ───────
function useCountUp(target, decimals = 0, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, decimals, duration]);
  return value;
}

// ── Animated metric card ─────────────────────────────────────────────────────
function MetricCard({ metric, start }) {
  const count = useCountUp(metric.num, metric.decimals, 1800, start);
  return (
    <div style={{ background: "#0a0a0a", padding: 40, textAlign: "center" }}>
      <div
        className="dm-title"
        style={{
          fontSize: 56,
          background: "linear-gradient(90deg, #ff6b35, #f7931e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          transition: "all 0.1s",
        }}
      >
        {metric.prefix || ""}{count}{metric.suffix}
      </div>
      <div className="dm-body" style={{ fontSize: 13, color: "#666", marginTop: 8, fontWeight: 500 }}>
        {metric.label}
      </div>
    </div>
  );
}

// ── Animated performance bar ─────────────────────────────────────────────────
function PerfBar({ name, pct, start, delay = 0 }) {
  const [width, setWidth] = useState(0);
  const [countVal, setCountVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    const t = setTimeout(() => {
      let startTime = null;
      const duration = 1200;
      const step = (ts) => {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.round(eased * pct);
        setWidth(eased * pct);
        setCountVal(current);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(t);
  }, [start, pct, delay]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span className="dm-body" style={{ fontWeight: 600, fontSize: 15 }}>{name}</span>
        <span className="dm-body" style={{ color: "#ff6b35", fontWeight: 700, fontSize: 15 }}>
          {countVal}% avg. client growth
        </span>
      </div>
      <div style={{ height: 8, background: "#1a1a1a", borderRadius: 4, overflow: "hidden", position: "relative" }}>
        {/* Glow pulse on the leading edge */}
        <div style={{
          position: "absolute", top: 0, left: 0, bottom: 0,
          width: `${width}%`,
          background: "linear-gradient(90deg, #ff6b35, #f7931e)",
          borderRadius: 4,
          transition: "width 0.05s linear",
          boxShadow: start ? "4px 0 12px #ff6b3588" : "none",
        }} />
      </div>
    </div>
  );
}

// ── useInView: fires once when element enters viewport ───────────────────────
function useInView(ref, threshold = 0.3) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function DigitalMarketing() {
  const metricsRef = useRef(null);
  const perfRef    = useRef(null);
  const metricsVisible = useInView(metricsRef, 0.2);
  const perfVisible    = useInView(perfRef,    0.2);

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@300;400;500;600;700&display=swap');
        .dm-title { font-family: 'Bebas Neue', sans-serif; letter-spacing: 1px; }
        .dm-body  { font-family: 'Manrope', sans-serif; }
        .dm-card  { border: 1px solid #222; border-radius: 20px; padding: 32px; transition: all 0.3s; cursor: default; position: relative; overflow: hidden; }
        .dm-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #ff6b35, #f7931e); opacity: 0; transition: opacity 0.3s; }
        .dm-card:hover { border-color: #333; background: #111; transform: translateY(-4px); }
        .dm-card:hover::before { opacity: 1; }
        .dm-badge { display: inline-block; background: linear-gradient(90deg, #ff6b35, #f7931e); color: #fff; padding: 5px 16px; border-radius: 100px; font-family: 'Manrope', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.5px; }
        .dm-btn { background: linear-gradient(90deg, #ff6b35, #f7931e); color: #fff; border: none; padding: 15px 44px; border-radius: 100px; font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 15px; cursor: pointer; transition: opacity 0.2s, transform 0.2s; }
        .dm-btn:hover { opacity: 0.9; transform: scale(1.03); }
        .dm-btn-outline { background: transparent; color: #fff; border: 1.5px solid #444; padding: 14px 36px; border-radius: 100px; font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 15px; cursor: pointer; transition: border-color 0.2s; }
        .dm-btn-outline:hover { border-color: #ff6b35; color: #ff6b35; }
        .star { color: #f7931e; font-size: 16px; }
        .quote-card { background: #111; border: 1px solid #222; border-radius: 20px; padding: 28px; }
        .ticker { white-space: nowrap; animation: ticker 20s linear infinite; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* Hero */}
      <section style={{ padding: "80px 5% 60px", maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <div style={{ marginBottom: 28 }}><span className="dm-badge">Digital Marketing Agency</span></div>
        <h1 className="dm-title" style={{ fontSize: "clamp(60px, 9vw, 130px)", lineHeight: 0.95, marginBottom: 28, background: "linear-gradient(180deg, #fff 40%, #555)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          GROW<br />FASTER.<br />SPEND SMARTER.
        </h1>
        <p className="dm-body" style={{ fontSize: 17, color: "#888", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.8, fontWeight: 400 }}>
          Data-driven marketing strategies that fill your pipeline, grow your audience, and compound your revenue — month over month.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="dm-btn">Get Free Audit →</button>
          <button className="dm-btn-outline">See Results</button>
        </div>
      </section>

      {/* Ticker */}
      <div style={{ background: "#ff6b35", padding: "12px 0", overflow: "hidden", marginBottom: 80 }}>
        <div className="ticker dm-title" style={{ display: "inline-flex", gap: 60, fontSize: 20, color: "#fff" }}>
          {["SEO GROWTH ✦","PAID MEDIA ✦","CONTENT STRATEGY ✦","EMAIL MARKETING ✦","SOCIAL MEDIA ✦","CRO ✦","ANALYTICS ✦",
            "SEO GROWTH ✦","PAID MEDIA ✦","CONTENT STRATEGY ✦","EMAIL MARKETING ✦","SOCIAL MEDIA ✦","CRO ✦","ANALYTICS ✦"].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* Metrics — animated count-up on scroll */}
      <section style={{ padding: "0 5% 80px", maxWidth: 1200, margin: "0 auto" }} ref={metricsRef}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 2, background: "#1a1a1a", borderRadius: 20, overflow: "hidden",
        }}>
          {metrics.map((m, i) => (
            <MetricCard key={i} metric={m} start={metricsVisible} />
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "0 5% 80px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
          <h2 className="dm-title" style={{ fontSize: 56, lineHeight: 0.95 }}>OUR<br />SERVICES</h2>
          <p className="dm-body" style={{ color: "#666", fontSize: 15, maxWidth: 300, lineHeight: 1.7 }}>
            Every channel, mastered. Every campaign, accountable. Every dollar, tracked.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: 16 }}>
          {channels.map((c, i) => (
            <div key={i} className="dm-card">
              <div style={{ fontSize: 36, marginBottom: 16 }}>{c.icon}</div>
              <h3 className="dm-title" style={{ fontSize: 28, marginBottom: 10 }}>{c.name}</h3>
              <p className="dm-body" style={{ color: "#666", fontSize: 14, lineHeight: 1.7 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Channel Performance — animated bars on scroll */}
      <section
        ref={perfRef}
        style={{ padding: "60px 5%", background: "#0f0f0f", borderRadius: 32, maxWidth: 1160, margin: "0 auto 80px" }}
      >
        <h2 className="dm-title" style={{ fontSize: 42, marginBottom: 8 }}>CHANNEL PERFORMANCE</h2>
        <p className="dm-body" style={{ color: "#555", fontSize: 14, marginBottom: 40 }}>
          Average growth delivered across active client campaigns
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {perfChannels.map(([name, pct], i) => (
            <PerfBar
              key={name}
              name={name}
              pct={pct}
              start={perfVisible}
              delay={i * 120}
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "0 5% 80px", maxWidth: 1200, margin: "0 auto" }}>
        <h2 className="dm-title" style={{ fontSize: 48, marginBottom: 36 }}>WHAT CLIENTS SAY</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="quote-card">
              <div style={{ marginBottom: 16 }}>
                {Array(t.stars).fill("★").map((s, j) => <span key={j} className="star">{s}</span>)}
              </div>
              <p className="dm-body" style={{ color: "#bbb", fontSize: 15, lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
              <div>
                <div className="dm-body" style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div className="dm-body" style={{ color: "#555", fontSize: 13 }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 5%", background: "linear-gradient(135deg, #ff6b35, #f7931e)", textAlign: "center", borderRadius: "32px 32px 0 0", maxWidth: 1200, margin: "0 auto 0" }}>
        <h2 className="dm-title" style={{ fontSize: "clamp(48px, 7vw, 90px)", color: "#fff", marginBottom: 16, lineHeight: 0.95 }}>
          READY TO<br />DOMINATE?
        </h2>
        <p className="dm-body" style={{ color: "rgba(255,255,255,0.8)", fontSize: 17, marginBottom: 36 }}>
          Get your free marketing audit — no strings, no fluff.
        </p>
        <Link to="/pricing">
          <button style={{ background: "#0a0a0a", color: "#fff", border: "none", padding: "16px 56px", borderRadius: 100, fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
            Start Free Trial
          </button>
        </Link>
      </section>
    </div>
  );
}