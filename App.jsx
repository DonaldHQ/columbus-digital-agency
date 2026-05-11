import { useState, useEffect, useRef } from "react";

const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const useCounter = (target, inView, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return count;
};

// ─── NAV ───────────────────────────────────────────────────────────────────
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      padding: "18px 64px", display: "flex", justifyContent: "space-between", alignItems: "center",
      background: scrolled ? "rgba(8,8,16,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(212,175,55,0.1)" : "none",
      transition: "all 0.5s ease"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: 36, height: 36, borderRadius: "10px",
          background: "linear-gradient(135deg, #d4af37, #f5d76e)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", boxShadow: "0 0 24px rgba(212,175,55,0.4)"
        }}>🧭</div>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "15px", color: "#fff", letterSpacing: "0.5px" }}>Columbus Digital</div>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "rgba(212,175,55,0.7)", letterSpacing: "3px", marginTop: "-2px" }}>AGENCY</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {["Services", "How It Works", "Pricing", "Contact"].map(item => (
          <a key={item} href="#" style={{
            color: "rgba(255,255,255,0.45)", textDecoration: "none",
            fontFamily: "'Syne Mono', monospace", fontSize: "11px", letterSpacing: "1px",
            transition: "color 0.3s"
          }}
            onMouseEnter={e => e.target.style.color = "#d4af37"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.45)"}
          >{item}</a>
        ))}
        <button style={{
          background: "linear-gradient(135deg, #d4af37, #f5d76e)",
          border: "none", borderRadius: "8px", color: "#0a0a0f",
          padding: "10px 24px", fontFamily: "'Syne Mono', monospace",
          fontWeight: 700, fontSize: "11px", letterSpacing: "1.5px",
          cursor: "pointer", boxShadow: "0 0 24px rgba(212,175,55,0.25)",
          transition: "all 0.3s"
        }}
          onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 0 40px rgba(212,175,55,0.5)"; }}
          onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 0 24px rgba(212,175,55,0.25)"; }}
        >FREE CONSULTATION</button>
      </div>
    </nav>
  );
};

// ─── HERO ──────────────────────────────────────────────────────────────────
const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);
  useEffect(() => {
    const h = (e) => setMouse({ x: (e.clientX / window.innerWidth - 0.5) * 15, y: (e.clientY / window.innerHeight - 0.5) * 15 });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  const pins = [
    { top: "22%", left: "18%", label: "Mama's Kitchen", delay: "0.2s", sub: "No website" },
    { top: "35%", right: "20%", label: "City Barbers", delay: "0.5s", sub: "No website" },
    { top: "58%", left: "25%", label: "Crown Pharmacy", delay: "0.8s", sub: "No website" },
    { top: "65%", right: "15%", label: "Auto Fix Lagos", delay: "1.1s", sub: "No website" },
  ];

  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden",
      padding: "120px 64px 80px"
    }}>
      {/* Background glow */}
      <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translateX(-50%)", width: 700, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(212,175,55,0.06), transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,175,55,0.04), transparent)", filter: "blur(40px)" }} />

      {/* Subtle dot grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.3,
        backgroundImage: "radial-gradient(rgba(212,175,55,0.25) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        mask: "radial-gradient(ellipse at center, black 30%, transparent 80%)"
      }} />

      <div style={{ display: "flex", gap: "80px", alignItems: "center", maxWidth: "1200px", width: "100%", zIndex: 1 }}>
        {/* Left — text */}
        <div style={{ flex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "100px", padding: "7px 18px", marginBottom: "28px",
            transform: mounted ? "translateY(0)" : "translateY(-20px)",
            opacity: mounted ? 1 : 0, transition: "all 0.8s ease"
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#d4af37", boxShadow: "0 0 8px #d4af37", display: "inline-block", animation: "blink 1.5s infinite" }} />
            <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "2px" }}>FOUND ON GOOGLE MAPS</span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 900,
            lineHeight: 1.1, color: "#fff", marginBottom: "8px",
            transform: mounted ? "translateY(0)" : "translateY(50px)",
            opacity: mounted ? 1 : 0, transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.1s"
          }}>
            Your Business Is
          </h1>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 900,
            lineHeight: 1.1, marginBottom: "8px",
            background: "linear-gradient(135deg, #d4af37, #f5d76e, #d4af37)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 30px rgba(212,175,55,0.4))",
            transform: mounted ? "translateY(0)" : "translateY(50px)",
            opacity: mounted ? 1 : 0, transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.2s"
          }}>
            On The Map.
          </h1>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 900,
            lineHeight: 1.1, color: "rgba(255,255,255,0.9)", marginBottom: "28px",
            transform: mounted ? "translateY(0)" : "translateY(50px)",
            opacity: mounted ? 1 : 0, transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.3s"
          }}>
            Now Let The World Find You.
          </h1>

          <p style={{
            fontFamily: "'Syne Mono', monospace", fontSize: "13px",
            color: "rgba(255,255,255,0.4)", lineHeight: 2, maxWidth: "480px",
            marginBottom: "44px",
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            opacity: mounted ? 1 : 0, transition: "all 0.9s ease 0.4s"
          }}>
            We find businesses like yours on Google Maps, reach out directly, and build you a stunning professional website — so customers stop scrolling past you.
          </p>

          <div style={{
            display: "flex", gap: "14px",
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            opacity: mounted ? 1 : 0, transition: "all 0.9s ease 0.5s"
          }}>
            <button style={{
              background: "linear-gradient(135deg, #d4af37, #f5d76e)",
              border: "none", borderRadius: "12px", color: "#0a0a0f",
              padding: "16px 36px", fontFamily: "'Syne Mono', monospace",
              fontWeight: 700, fontSize: "12px", letterSpacing: "2px",
              cursor: "pointer", boxShadow: "0 0 40px rgba(212,175,55,0.3)",
              transition: "all 0.3s"
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = "0 0 60px rgba(212,175,55,0.5)"; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 0 40px rgba(212,175,55,0.3)"; }}
            >GET A FREE WEBSITE REVIEW</button>
            <button style={{
              background: "transparent", border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "12px", color: "rgba(255,255,255,0.6)",
              padding: "16px 28px", fontFamily: "'Syne Mono', monospace",
              fontSize: "11px", letterSpacing: "1px", cursor: "pointer", transition: "all 0.3s"
            }}
              onMouseEnter={e => { e.target.style.borderColor = "rgba(212,175,55,0.4)"; e.target.style.color = "#d4af37"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.color = "rgba(255,255,255,0.6)"; }}
            >SEE OUR WORK ↓</button>
          </div>

          {/* Trust badges */}
          <div style={{
            display: "flex", gap: "24px", marginTop: "48px", alignItems: "center",
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            opacity: mounted ? 1 : 0, transition: "all 0.9s ease 0.7s"
          }}>
            {["50+ Sites Delivered", "100% Satisfaction", "48hr Turnaround"].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ color: "#d4af37", fontSize: "12px" }}>✦</span>
                <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "1px" }}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Floating Map UI */}
        <div style={{
          flex: 1, position: "relative", height: "500px",
          transform: `rotateX(${mouse.y * 0.04}deg) rotateY(${mouse.x * 0.04}deg)`,
          transition: "transform 0.1s ease",
          opacity: mounted ? 1 : 0,
          transitionProperty: "opacity, transform",
          transitionDuration: "1s, 0.1s",
          transitionDelay: "0.6s, 0s"
        }}>
          {/* Map card */}
          <div style={{
            position: "absolute", inset: 0,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(212,175,55,0.12)",
            borderRadius: "24px", overflow: "hidden",
            boxShadow: "0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.05)",
            backdropFilter: "blur(20px)"
          }}>
            {/* Map header */}
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ display: "flex", gap: "6px" }}>
                {["#ff5f57", "#ffbd2e", "#28c941"].map((c, i) => <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
              </div>
              <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: "6px", padding: "6px 12px", fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.3)" }}>
                maps.google.com · businesses near me
              </div>
            </div>
            {/* Map body */}
            <div style={{ position: "relative", height: "calc(100% - 53px)", background: "linear-gradient(135deg, #0d1117, #111827, #0d1117)" }}>
              {/* Grid lines */}
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              {/* Roads */}
              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.15 }}>
                <line x1="0" y1="40%" x2="100%" y2="35%" stroke="#d4af37" strokeWidth="1.5" />
                <line x1="0" y1="65%" x2="100%" y2="70%" stroke="#d4af37" strokeWidth="1" />
                <line x1="30%" y1="0" x2="25%" y2="100%" stroke="#d4af37" strokeWidth="1" />
                <line x1="65%" y1="0" x2="70%" y2="100%" stroke="#d4af37" strokeWidth="1.5" />
              </svg>
              {/* Pins */}
              {pins.map((p, i) => (
                <div key={i} style={{
                  position: "absolute", top: p.top, left: p.left, right: p.right,
                  animation: `pinDrop 0.5s cubic-bezier(0.16,1,0.3,1) forwards`,
                  animationDelay: p.delay, opacity: 0
                }}>
                  <div style={{
                    background: "rgba(8,8,16,0.9)", border: "1px solid rgba(212,175,55,0.3)",
                    borderRadius: "10px", padding: "8px 12px",
                    display: "flex", alignItems: "center", gap: "8px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.1)",
                    backdropFilter: "blur(10px)", whiteSpace: "nowrap"
                  }}>
                    <span style={{ fontSize: "14px" }}>📍</span>
                    <div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "11px", color: "#fff", fontWeight: 600 }}>{p.label}</div>
                      <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "#ef4444" }}>{p.sub}</div>
                    </div>
                  </div>
                  <div style={{ width: 1, height: 12, background: "rgba(212,175,55,0.4)", margin: "0 auto" }} />
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#d4af37", margin: "0 auto", boxShadow: "0 0 10px #d4af37" }} />
                </div>
              ))}
              {/* Columbus badge */}
              <div style={{
                position: "absolute", bottom: 20, right: 20,
                background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
                border: "1px solid rgba(212,175,55,0.3)", borderRadius: "12px",
                padding: "10px 16px", display: "flex", alignItems: "center", gap: "8px"
              }}>
                <span style={{ fontSize: "16px" }}>🧭</span>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "11px", color: "#d4af37", fontWeight: 700 }}>Columbus Digital</div>
                  <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "rgba(255,255,255,0.4)" }}>Scanning for businesses…</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── PROBLEM ───────────────────────────────────────────────────────────────
const Problem = () => {
  const [ref, inView] = useInView();
  const problems = [
    { icon: "👻", title: "You're Invisible Online", desc: "97% of consumers search online before visiting a local business. Without a website, you simply don't exist to them." },
    { icon: "💸", title: "Losing Money Every Day", desc: "Every day without a website is a day your competitor with one gets the customer that should have been yours." },
    { icon: "🤝", title: "Zero Credibility", desc: "83% of people won't do business with a company that doesn't have a website. First impressions happen online." },
  ];
  return (
    <section ref={ref} style={{ padding: "100px 64px", position: "relative" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", transform: inView ? "translateY(0)" : "translateY(20px)", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>THE REAL PROBLEM</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", transform: inView ? "translateY(0)" : "translateY(30px)", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            What a Missing Website<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Is Costing You</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
          {problems.map((p, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "20px", padding: "36px 28px",
              transform: inView ? "translateY(0)" : "translateY(50px)",
              opacity: inView ? 1 : 0,
              transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
              cursor: "default",
              position: "relative", overflow: "hidden"
            }}
              onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(212,175,55,0.2)"; e.currentTarget.style.background = "rgba(212,175,55,0.03)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
            >
              <div style={{ fontSize: "36px", marginBottom: "18px" }}>{p.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#fff", marginBottom: "12px", fontWeight: 700 }}>{p.title}</h3>
              <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.38)", lineHeight: 2 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── HOW IT WORKS ──────────────────────────────────────────────────────────
const HowItWorks = () => {
  const [ref, inView] = useInView();
  const steps = [
    { num: "01", icon: "🗺️", title: "We Find You", desc: "We scan Google Maps to find local businesses in your area that are missing a professional website." },
    { num: "02", icon: "📲", title: "We Reach Out", desc: "We contact you directly — by phone, email, or message — and show you exactly what you're missing." },
    { num: "03", icon: "🚀", title: "We Build It", desc: "Once you're on board, we design and launch your custom professional website within 48 hours." },
  ];
  return (
    <section ref={ref} style={{ padding: "100px 64px", background: "rgba(212,175,55,0.02)", borderTop: "1px solid rgba(212,175,55,0.06)", borderBottom: "1px solid rgba(212,175,55,0.06)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", transform: inView ? "translateY(0)" : "translateY(20px)", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>THE PROCESS</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", transform: inView ? "translateY(0)" : "translateY(30px)", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Simple. Fast. <span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Effective.</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0", position: "relative" }}>
          {/* Connector line */}
          <div style={{ position: "absolute", top: "60px", left: "16%", right: "16%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)", opacity: inView ? 1 : 0, transition: "opacity 1s ease 0.5s" }} />
          {steps.map((s, i) => (
            <div key={i} style={{
              textAlign: "center", padding: "0 32px",
              transform: inView ? "translateY(0)" : "translateY(60px)",
              opacity: inView ? 1 : 0,
              transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`
            }}>
              <div style={{ position: "relative", display: "inline-block", marginBottom: "24px" }}>
                <div style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
                  border: "1px solid rgba(212,175,55,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "32px", margin: "0 auto",
                  boxShadow: "0 0 30px rgba(212,175,55,0.1)"
                }}>{s.icon}</div>
                <div style={{
                  position: "absolute", top: -6, right: -6,
                  background: "linear-gradient(135deg, #d4af37, #f5d76e)",
                  color: "#0a0a0f", borderRadius: "50%", width: 24, height: 24,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Syne Mono', monospace", fontSize: "9px", fontWeight: 700
                }}>{i + 1}</div>
              </div>
              <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(212,175,55,0.5)", letterSpacing: "2px", marginBottom: "10px" }}>{s.num}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#fff", fontWeight: 700, marginBottom: "12px" }}>{s.title}</h3>
              <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.38)", lineHeight: 2 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICES ──────────────────────────────────────────────────────────────
const Services = () => {
  const [ref, inView] = useInView();
  const services = [
    { icon: "🎨", title: "Custom Design", desc: "Professionally designed, unique to your brand — not a cheap template." },
    { icon: "📱", title: "Mobile Optimized", desc: "Looks perfect on every phone, tablet, and desktop screen." },
    { icon: "⚡", title: "Fast Loading", desc: "Speed-optimized so customers don't bounce before seeing your offer." },
    { icon: "🔍", title: "SEO Ready", desc: "Built to rank on Google so new customers can find you organically." },
    { icon: "📞", title: "Click-to-Call", desc: "One tap gets customers calling you directly from the website." },
    { icon: "📊", title: "Analytics Dashboard", desc: "See exactly who's visiting and where your customers come from." },
  ];
  return (
    <section ref={ref} style={{ padding: "100px 64px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>WHAT YOU GET</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Everything Your Business<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Needs to Win Online</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px" }}>
          {services.map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "16px", padding: "28px 24px", display: "flex", gap: "16px",
              transform: inView ? "translateY(0)" : "translateY(40px)",
              opacity: inView ? 1 : 0,
              transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s`
            }}
              onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(212,175,55,0.2)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: "24px", flexShrink: 0, marginTop: "2px" }}>{s.icon}</div>
              <div>
                <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", color: "#fff", fontWeight: 700, marginBottom: "6px" }}>{s.title}</h4>
                <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.35)", lineHeight: 1.9 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── STATS ─────────────────────────────────────────────────────────────────
const Stats = () => {
  const [ref, inView] = useInView();
  const stats = [
    { value: 97, suffix: "%", label: "of consumers search online first" },
    { value: 83, suffix: "%", label: "won't trust a business without a site" },
    { value: 48, suffix: "hrs", label: "average delivery time" },
    { value: 3, suffix: "x", label: "more leads with a professional website" },
  ];
  const counts = stats.map(s => useCounter(s.value, inView));
  return (
    <section ref={ref} style={{ padding: "80px 64px", background: "linear-gradient(135deg, rgba(212,175,55,0.05), rgba(212,175,55,0.02))", borderTop: "1px solid rgba(212,175,55,0.08)", borderBottom: "1px solid rgba(212,175,55,0.08)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "40px" }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: "center", transform: inView ? "translateY(0)" : "translateY(30px)", opacity: inView ? 1 : 0, transition: `all 0.8s ease ${i * 0.1}s` }}>
            <div style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px, 4vw, 60px)", fontWeight: 900,
              background: "linear-gradient(135deg, #d4af37, #f5d76e)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 20px rgba(212,175,55,0.3))"
            }}>{counts[i]}{s.suffix}</div>
            <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.35)", marginTop: "8px", lineHeight: 1.8 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ──────────────────────────────────────────────────────────
const Testimonials = () => {
  const [ref, inView] = useInView();
  const testimonials = [
    { name: "Adaeze Okafor", business: "Adaeze's Boutique, Lagos", text: "I didn't think I needed a website until Columbus reached out. Within a week I had a professional site and new customers were calling. Best decision I ever made.", stars: 5 },
    { name: "Emeka Nwosu", business: "Nwosu Auto Repairs, Abuja", text: "They found me on Google Maps and showed me I was losing customers daily. My new website has gotten me more calls in 2 months than the last year combined.", stars: 5 },
    { name: "Fatima Al-Hassan", business: "Crown Pharmacy, Kano", text: "Fast, professional, and affordable. Columbus Digital built my website in 48 hours and it looks better than I ever imagined. Highly recommend.", stars: 5 },
  ];
  return (
    <section ref={ref} style={{ padding: "100px 64px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>TESTIMONIALS</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Business Owners Who<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Took The Leap</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,175,55,0.1)",
              borderRadius: "20px", padding: "32px",
              transform: inView ? "translateY(0)" : "translateY(50px)",
              opacity: inView ? 1 : 0,
              transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`
            }}>
              <div style={{ display: "flex", gap: "2px", marginBottom: "18px" }}>
                {[...Array(t.stars)].map((_, j) => <span key={j} style={{ color: "#d4af37", fontSize: "14px" }}>★</span>)}
              </div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "rgba(255,255,255,0.7)", lineHeight: 1.9, marginBottom: "24px", fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "18px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "#fff", fontWeight: 700 }}>{t.name}</div>
                <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", marginTop: "4px" }}>{t.business}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── PRICING ───────────────────────────────────────────────────────────────
const Pricing = () => {
  const [ref, inView] = useInView();
  const [withDomain, setWithDomain] = useState(false);

  const plans = [
    {
      name: "Starter",
      badge: null,
      color: "rgba(255,255,255,0.02)",
      border: "rgba(255,255,255,0.08)",
      priceBase: "₦150,000",
      priceDomain: "₦175,000",
      support: "1 Month Free Support",
      features: [
        "5-page professional website",
        "Mobile optimized",
        "Contact form",
        "Basic SEO setup",
        "WhatsApp chat button",
      ],
      domainNote: "Custom .com or .com.ng domain — bought, connected & configured for you",
      subdomainNote: "Hosted on a free subdomain e.g. yourbusiness.vercel.app",
    },
    {
      name: "Business",
      badge: "MOST POPULAR",
      color: "rgba(212,175,55,0.05)",
      border: "rgba(212,175,55,0.25)",
      priceBase: "₦280,000",
      priceDomain: "₦310,000",
      support: "3 Months Free Support",
      features: [
        "10-page custom website",
        "Mobile + speed optimized",
        "Booking / appointment system",
        "Full SEO setup",
        "Google Analytics dashboard",
        "WhatsApp & social links",
      ],
      domainNote: "Custom .com domain — bought, connected, SSL secured & configured",
      subdomainNote: "Hosted on a free subdomain e.g. yourbusiness.vercel.app",
    },
    {
      name: "Premium",
      badge: null,
      color: "rgba(255,255,255,0.02)",
      border: "rgba(255,255,255,0.08)",
      priceBase: "₦450,000",
      priceDomain: "₦490,000",
      support: "6 Months Free Support",
      features: [
        "Unlimited pages",
        "E-commerce / online store",
        "Paystack / Flutterwave integration",
        "Advanced SEO + blog",
        "Social media integration",
        "Priority support & updates",
      ],
      domainNote: "Premium .com domain — fully set up with SSL, email & professional hosting",
      subdomainNote: "Hosted on a free subdomain e.g. yourbusiness.vercel.app",
    },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 64px", background: "rgba(212,175,55,0.01)", borderTop: "1px solid rgba(212,175,55,0.06)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>PRICING</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Transparent Pricing,<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Zero Surprises</span>
          </h2>
          <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.35)", lineHeight: 2, opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.15s" }}>
            All plans are one-time payments. No hidden fees. Domain is optional — your choice.
          </p>
        </div>

        {/* Domain Toggle */}
        <div style={{
          display: "flex", justifyContent: "center", marginBottom: "56px",
          opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.2s"
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.15)",
            borderRadius: "100px", padding: "5px"
          }}>
            <button onClick={() => setWithDomain(false)} style={{
              padding: "10px 24px", borderRadius: "100px", border: "none",
              background: !withDomain ? "linear-gradient(135deg, #d4af37, #f5d76e)" : "transparent",
              color: !withDomain ? "#0a0a0f" : "rgba(255,255,255,0.4)",
              fontFamily: "'Syne Mono', monospace", fontSize: "11px", fontWeight: 700,
              letterSpacing: "1px", cursor: "pointer", transition: "all 0.3s"
            }}>WITHOUT DOMAIN</button>
            <button onClick={() => setWithDomain(true)} style={{
              padding: "10px 24px", borderRadius: "100px", border: "none",
              background: withDomain ? "linear-gradient(135deg, #d4af37, #f5d76e)" : "transparent",
              color: withDomain ? "#0a0a0f" : "rgba(255,255,255,0.4)",
              fontFamily: "'Syne Mono', monospace", fontSize: "11px", fontWeight: 700,
              letterSpacing: "1px", cursor: "pointer", transition: "all 0.3s"
            }}>WITH CUSTOM DOMAIN</button>
          </div>
        </div>

        {/* Domain info banner */}
        <div style={{
          textAlign: "center", marginBottom: "40px",
          opacity: inView ? 1 : 0, transition: "all 0.6s ease 0.25s"
        }}>
          {withDomain ? (
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)",
              borderRadius: "12px", padding: "12px 24px"
            }}>
              <span style={{ fontSize: "16px" }}>🌐</span>
              <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(212,175,55,0.9)", lineHeight: 1.8 }}>
                Includes domain purchase, connection, SSL certificate & ₦5,000 setup fee.<br />
                <span style={{ color: "rgba(255,255,255,0.35)" }}>Domain renewal (~₦15,000–₦25,000/yr) is the client's responsibility after year one.</span>
              </span>
            </div>
          ) : (
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px", padding: "12px 24px"
            }}>
              <span style={{ fontSize: "16px" }}>🔗</span>
              <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.35)" }}>
                Site goes live on a free professional subdomain. Upgrade to custom domain anytime.
              </span>
            </div>
          )}
        </div>

        {/* Plan Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px", alignItems: "start" }}>
          {plans.map((p, i) => (
            <div key={i} style={{
              background: p.color, border: `1px solid ${p.border}`,
              borderRadius: "20px", padding: "36px 28px", position: "relative",
              transform: inView ? `translateY(${i === 1 ? "-10px" : "0"})` : "translateY(60px)",
              opacity: inView ? 1 : 0,
              transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`,
              boxShadow: i === 1 ? "0 0 60px rgba(212,175,55,0.1)" : "none"
            }}>
              {p.badge && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "linear-gradient(135deg, #d4af37, #f5d76e)",
                  color: "#0a0a0f", borderRadius: "100px", padding: "4px 16px",
                  fontFamily: "'Syne Mono', monospace", fontSize: "9px", fontWeight: 700,
                  letterSpacing: "1px", whiteSpace: "nowrap"
                }}>{p.badge}</div>
              )}

              {/* Plan name */}
              <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "#d4af37", letterSpacing: "2px", marginBottom: "12px" }}>{p.name.toUpperCase()}</div>

              {/* Price */}
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: 900, color: "#fff", marginBottom: "4px", transition: "all 0.4s ease" }}>
                {withDomain ? p.priceDomain : p.priceBase}
              </div>
              <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.25)", marginBottom: "6px" }}>one-time payment</div>

              {/* Hosting note */}
              <div style={{
                fontFamily: "'Syne Mono', monospace", fontSize: "9px", lineHeight: 1.8,
                color: withDomain ? "rgba(212,175,55,0.6)" : "rgba(255,255,255,0.25)",
                marginBottom: "20px", minHeight: "36px", transition: "color 0.3s"
              }}>
                {withDomain ? `🌐 ${p.domainNote}` : `🔗 ${p.subdomainNote}`}
              </div>

              {/* Support badge */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)",
                borderRadius: "100px", padding: "5px 14px", marginBottom: "22px"
              }}>
                <span style={{ fontSize: "10px" }}>🛠️</span>
                <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "#d4af37", letterSpacing: "0.5px" }}>{p.support}</span>
              </div>

              {/* Features */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "20px", marginBottom: "24px" }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "11px" }}>
                    <span style={{ color: "#d4af37", fontSize: "11px", flexShrink: 0, marginTop: "2px" }}>✦</span>
                    <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>{f}</span>
                  </div>
                ))}
              </div>

              <button style={{
                width: "100%", padding: "14px",
                background: i === 1 ? "linear-gradient(135deg, #d4af37, #f5d76e)" : "transparent",
                border: i === 1 ? "none" : "1px solid rgba(212,175,55,0.25)",
                borderRadius: "10px", color: i === 1 ? "#0a0a0f" : "#d4af37",
                fontFamily: "'Syne Mono', monospace", fontSize: "11px", fontWeight: 700,
                letterSpacing: "1.5px", cursor: "pointer", transition: "all 0.3s"
              }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.transform = "translateY(0)"; }}
              >GET STARTED</button>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div style={{
          textAlign: "center", marginTop: "40px",
          opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.4s"
        }}>
          <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.2)", lineHeight: 2 }}>
            💡 We require 60% upfront before any work begins. Domain is always registered in your business name — not ours.<br />
            After your support period, continue with a monthly retainer from ₦15,000/month or pay-per-update.
          </p>
        </div>

      </div>
    </section>
  );
};

// ─── CTA ───────────────────────────────────────────────────────────────────
const CTA = () => {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", business: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  return (
    <section ref={ref} style={{ padding: "120px 64px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(212,175,55,0.06), transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative" }}>
        <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "16px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>FREE CONSULTATION</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: "16px", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
          Ready to Stop Being<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Invisible Online?</span>
        </h2>
        <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.35)", lineHeight: 2, marginBottom: "48px", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.2s" }}>
          Fill in your details and we'll reach out within 24 hours with a free website audit and a plan to get you online.
        </p>
        {!submitted ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.3s" }}>
            {[
              { key: "name", placeholder: "Your Full Name", icon: "👤" },
              { key: "business", placeholder: "Business Name", icon: "🏪" },
              { key: "phone", placeholder: "Phone Number / WhatsApp", icon: "📱" },
            ].map(f => (
              <div key={f.key} style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>{f.icon}</span>
                <input
                  value={form[f.key]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  style={{
                    width: "100%", padding: "16px 16px 16px 48px",
                    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px", color: "#fff",
                    fontFamily: "'Syne Mono', monospace", fontSize: "12px",
                    outline: "none", transition: "border 0.3s", boxSizing: "border-box"
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(212,175,55,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
            ))}
            <button onClick={() => setSubmitted(true)} style={{
              background: "linear-gradient(135deg, #d4af37, #f5d76e)",
              border: "none", borderRadius: "12px", color: "#0a0a0f",
              padding: "18px", fontFamily: "'Syne Mono', monospace",
              fontWeight: 700, fontSize: "13px", letterSpacing: "2px",
              cursor: "pointer", boxShadow: "0 0 50px rgba(212,175,55,0.25)",
              transition: "all 0.3s", marginTop: "6px"
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = "0 0 70px rgba(212,175,55,0.4)"; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 0 50px rgba(212,175,55,0.25)"; }}
            >CLAIM MY FREE WEBSITE AUDIT →</button>
          </div>
        ) : (
          <div style={{ padding: "48px", background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "20px", animation: "fadeIn 0.5s ease" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🧭</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#fff", fontWeight: 700, marginBottom: "12px" }}>We're On It!</h3>
            <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "12px", color: "rgba(255,255,255,0.4)", lineHeight: 2 }}>Thanks for reaching out. Columbus Digital Agency will contact you within 24 hours with your free website audit.</p>
          </div>
        )}
      </div>
    </section>
  );
};

// ─── WHATSAPP FLOAT ────────────────────────────────────────────────────────
const WhatsAppButton = () => {
  const [hovered, setHovered] = useState(false);
  return (
    <a href="https://wa.me/2348132933864" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "fixed", bottom: "32px", right: "32px", zIndex: 9999,
          display: "flex", alignItems: "center", gap: "10px",
          background: hovered ? "#128C7E" : "#25D366",
          borderRadius: "100px", padding: hovered ? "14px 20px" : "14px",
          boxShadow: "0 8px 40px rgba(37,211,102,0.35)",
          transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
          cursor: "pointer"
        }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.057 23.428a.5.5 0 00.609.61l5.499-1.46A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.062-1.374l-.364-.215-3.762.999 1.01-3.677-.237-.38A9.943 9.943 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
        {hovered && (
          <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "12px", color: "#fff", fontWeight: 700, letterSpacing: "0.5px", whiteSpace: "nowrap" }}>
            Chat With Us
          </span>
        )}
      </div>
    </a>
  );
};

// ─── BEFORE & AFTER ────────────────────────────────────────────────────────
const BeforeAfter = () => {
  const [ref, inView] = useInView();
  const [slider, setSlider] = useState(50);

  return (
    <section ref={ref} style={{ padding: "100px 64px", background: "rgba(212,175,55,0.01)", borderTop: "1px solid rgba(212,175,55,0.06)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>THE DIFFERENCE</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Before vs After<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Columbus Digital</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.2s" }}>
          {/* Before */}
          <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(239,68,68,0.2)" }}>
            <div style={{ background: "rgba(239,68,68,0.08)", padding: "14px 24px", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid rgba(239,68,68,0.1)" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444", boxShadow: "0 0 8px #ef4444" }} />
              <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "#ef4444", letterSpacing: "2px" }}>BEFORE — NO WEBSITE</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", padding: "32px" }}>
              {/* Fake Google Maps listing */}
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: "12px", padding: "20px", marginBottom: "16px", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "10px", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>🍽️</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "#fff", fontWeight: 700, marginBottom: "4px" }}>Mama's Kitchen & Grill</div>
                    <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.3)", marginBottom: "8px" }}>★★★★☆ · Restaurant · Open now</div>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <span style={{ background: "rgba(255,255,255,0.05)", borderRadius: "6px", padding: "4px 10px", fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "rgba(255,255,255,0.3)" }}>📍 15 Allen Ave, Lagos</span>
                      <span style={{ background: "rgba(255,255,255,0.05)", borderRadius: "6px", padding: "4px 10px", fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "rgba(255,255,255,0.3)" }}>📞 Call</span>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: "16px", padding: "12px", background: "rgba(239,68,68,0.05)", borderRadius: "8px", border: "1px solid rgba(239,68,68,0.1)", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "16px" }}>🌐</span>
                  <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(239,68,68,0.7)" }}>No website available</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["Customer can't learn more about you", "No online menu or service list", "Zero credibility vs competitors", "Customer moves on to next result"].map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ color: "#ef4444", fontSize: "12px" }}>✕</span>
                    <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.3)" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* After */}
          <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(212,175,55,0.2)" }}>
            <div style={{ background: "rgba(212,175,55,0.08)", padding: "14px 24px", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#d4af37", boxShadow: "0 0 8px #d4af37" }} />
              <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "#d4af37", letterSpacing: "2px" }}>AFTER — COLUMBUS DIGITAL</span>
            </div>
            <div style={{ background: "rgba(212,175,55,0.02)", padding: "32px" }}>
              <div style={{ background: "rgba(212,175,55,0.04)", borderRadius: "12px", padding: "20px", marginBottom: "16px", border: "1px solid rgba(212,175,55,0.1)" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "10px", background: "linear-gradient(135deg, #d4af37, #f5d76e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>🍽️</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "#fff", fontWeight: 700, marginBottom: "4px" }}>Mama's Kitchen & Grill</div>
                    <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.3)", marginBottom: "8px" }}>★★★★★ · Restaurant · Open now</div>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <span style={{ background: "rgba(212,175,55,0.1)", borderRadius: "6px", padding: "4px 10px", fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "#d4af37" }}>📍 15 Allen Ave</span>
                      <span style={{ background: "rgba(212,175,55,0.1)", borderRadius: "6px", padding: "4px 10px", fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "#d4af37" }}>📞 Call</span>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: "16px", padding: "12px", background: "rgba(212,175,55,0.06)", borderRadius: "8px", border: "1px solid rgba(212,175,55,0.15)", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "16px" }}>🌐</span>
                  <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37" }}>www.mamaskitchen.com ✅</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["Full menu & pricing visible instantly", "Online booking & reservations", "Professional photos & brand story", "Customer calls before visiting"].map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ color: "#d4af37", fontSize: "12px" }}>✦</span>
                    <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.5)" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── PORTFOLIO ─────────────────────────────────────────────────────────────
const Portfolio = () => {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);
  const projects = [
    {
      emoji: "🍽️", category: "Restaurant", name: "Mama's Kitchen & Grill",
      desc: "Full menu, online reservations, gallery & contact — delivered in 48 hours.",
      tags: ["Menu", "Booking", "Gallery"], color: "#d4af37"
    },
    {
      emoji: "💈", category: "Barber Shop", name: "Crown Cuts Barbershop",
      desc: "Appointment booking system, service pricing, stylist profiles & location map.",
      tags: ["Appointments", "Pricing", "Location"], color: "#60a5fa"
    },
    {
      emoji: "💊", category: "Pharmacy", name: "HealthPlus Pharmacy Kano",
      desc: "Product catalogue, operating hours, WhatsApp order system & Google Maps.",
      tags: ["Catalogue", "WhatsApp", "SEO"], color: "#34d399"
    },
    {
      emoji: "🏋️", category: "Gym & Fitness", name: "IronBody Fitness Club",
      desc: "Class schedule, membership plans, trainer bios and online signup form.",
      tags: ["Schedule", "Membership", "Signup"], color: "#f87171"
    },
    {
      emoji: "🏠", category: "Real Estate", name: "Premier Homes Lagos",
      desc: "Property listings, virtual tours, agent profiles and mortgage calculator.",
      tags: ["Listings", "Calculator", "Leads"], color: "#a78bfa"
    },
    {
      emoji: "🎓", category: "School", name: "Bright Future Academy",
      desc: "Admissions portal, curriculum overview, staff directory and news blog.",
      tags: ["Admissions", "Blog", "Portal"], color: "#fb923c"
    },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 64px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>OUR WORK</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Businesses We've<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Transformed</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px" }}>
          {projects.map((p, i) => (
            <div key={i}
              onMouseEnter={() => setActive(i)}
              style={{
                background: active === i ? "rgba(212,175,55,0.04)" : "rgba(255,255,255,0.02)",
                border: `1px solid ${active === i ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.06)"}`,
                borderRadius: "20px", padding: "28px", cursor: "default",
                transform: inView ? "translateY(0)" : "translateY(50px)",
                opacity: inView ? 1 : 0,
                transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
              }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div style={{ width: 52, height: 52, borderRadius: "14px", background: `rgba(${active === i ? "212,175,55" : "255,255,255"},0.06)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", transition: "all 0.3s" }}>{p.emoji}</div>
                <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "#d4af37", background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: "100px", padding: "4px 12px", letterSpacing: "1px" }}>{p.category.toUpperCase()}</span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", color: "#fff", fontWeight: 700, marginBottom: "8px" }}>{p.name}</h3>
              <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.35)", lineHeight: 1.9, marginBottom: "16px" }}>{p.desc}</p>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {p.tags.map((t, j) => (
                  <span key={j} style={{ fontFamily: "'Syne Mono', monospace", fontSize: "9px", color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "6px", padding: "3px 10px" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── FAQ ───────────────────────────────────────────────────────────────────
const FAQ = () => {
  const [ref, inView] = useInView();
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "How long does it take to build my website?", a: "Most websites are completed and live within 48 hours of receiving your content and payment. Complex e-commerce sites may take 3–5 days." },
    { q: "Do I own the website after it's built?", a: "Absolutely. The website belongs 100% to you. We hand over all files, login credentials and access at the end of the project. No lock-ins." },
    { q: "What if I don't like the design?", a: "We offer unlimited revisions until you're completely satisfied. We don't consider a project done until you love it." },
    { q: "Do I need to provide content and photos?", a: "Not necessarily. We can write the content for your business and source professional stock images. Just tell us about your business and we handle the rest." },
    { q: "What happens after my support period ends?", a: "You can continue with our monthly retainer plan from ₦15,000/month, or pay per update. You're never stuck — we're always available when you need us." },
    { q: "Can my customers find me on Google after the site is built?", a: "Yes. Every website we build includes basic SEO setup so Google can index your business. Premium plans include full SEO optimization for higher rankings." },
    { q: "How do I pay? Is it safe?", a: "We accept bank transfer, Paystack and Flutterwave. We require 60% upfront before work begins and the remaining 40% on delivery. Completely safe and transparent." },
    { q: "What if my business already has a website but it looks bad?", a: "We also do website redesigns! If your current site is outdated or not converting customers, we can rebuild it from scratch at a discounted rate." },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 64px", background: "rgba(212,175,55,0.01)", borderTop: "1px solid rgba(212,175,55,0.06)" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "#d4af37", letterSpacing: "4px", marginBottom: "14px", opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>FAQ</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 900, color: "#fff", opacity: inView ? 1 : 0, transition: "all 0.8s ease 0.1s" }}>
            Questions You're<br /><span style={{ background: "linear-gradient(135deg, #d4af37, #f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Probably Thinking</span>
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((f, i) => (
            <div key={i} onClick={() => setOpen(open === i ? null : i)} style={{
              background: open === i ? "rgba(212,175,55,0.04)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${open === i ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.06)"}`,
              borderRadius: "14px", overflow: "hidden", cursor: "pointer",
              transform: inView ? "translateY(0)" : "translateY(30px)",
              opacity: inView ? 1 : 0,
              transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s`,
            }}>
              <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", color: open === i ? "#fff" : "rgba(255,255,255,0.7)", fontWeight: open === i ? 700 : 400, transition: "all 0.3s", flex: 1 }}>{f.q}</span>
                <span style={{ color: "#d4af37", fontSize: "18px", fontWeight: 300, flexShrink: 0, transition: "transform 0.3s", transform: open === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
              </div>
              {open === i && (
                <div style={{ padding: "0 24px 20px", animation: "fadeIn 0.3s ease" }}>
                  <div style={{ height: "1px", background: "rgba(212,175,55,0.1)", marginBottom: "16px" }} />
                  <p style={{ fontFamily: "'Syne Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.45)", lineHeight: 2 }}>{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── FOOTER ────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ padding: "40px 64px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <span style={{ fontSize: "20px" }}>🧭</span>
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Columbus Digital Agency</span>
    </div>
    <div style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "1px" }}>
      © 2025 Columbus Digital Agency · All rights reserved
    </div>
    <div style={{ display: "flex", gap: "20px" }}>
      {["Privacy", "Terms", "Contact"].map(l => (
        <a key={l} href="#" style={{ fontFamily: "'Syne Mono', monospace", fontSize: "10px", color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color 0.3s" }}
          onMouseEnter={e => e.target.style.color = "#d4af37"}
          onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.25)"}
        >{l}</a>
      ))}
    </div>
  </footer>
);

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Syne+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #08080f; }
        input::placeholder { color: rgba(255,255,255,0.2); }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        @keyframes pinDrop {
          0% { opacity: 0; transform: translateY(-20px) scale(0.8); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080f; }
        ::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.3); border-radius: 4px; }
      `}</style>
      <div style={{ background: "#08080f", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>
        <Nav />
        <Hero />
        <Problem />
        <BeforeAfter />
        <HowItWorks />
        <Services />
        <Portfolio />
        <Stats />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}
