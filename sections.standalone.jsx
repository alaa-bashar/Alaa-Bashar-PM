// Page sections
const { useState: useStateS, useEffect: useEffectS } = React;

function Nav() {
  const [menuOpen, setMenuOpen] = useStateS(false);
  useEffectS(() => {
    // Lock background scroll but keep the menu itself scrollable
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    // Close on Escape
    const handler = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);
  const closeAndGo = () => setMenuOpen(false);

  return (
    <React.Fragment>
      <nav className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand" onClick={closeAndGo}>
            <span className="brand-name">Alaa Bashar</span>
          </a>
          <div className="nav-links">
            {window.NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            <a href="mailto:alaa.ali.bashar@gmail.com" className="btn btn-primary btn-sm" style={{ marginLeft: 8 }}>
              Email Alaa <ArrowUpRight />
            </a>
          </div>
          <button className="nav-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            {menuOpen ?
            <React.Fragment>
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                Close
              </React.Fragment> :

            <React.Fragment>
                <svg viewBox="0 0 16 16" fill="none"><path d="M2.5 5 L13.5 5 M2.5 11 L13.5 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                Menu
              </React.Fragment>
            }
          </button>
        </div>
        <div className={"mobile-menu" + (menuOpen ? " open" : "")}>
          {window.NAV.map((n) =>
          <a key={n.href} href={n.href} onClick={closeAndGo}>
              {n.label}
              <ArrowUpRight size={14} />
            </a>
          )}
          <a href="mailto:alaa.ali.bashar@gmail.com" className="btn btn-primary" onClick={closeAndGo}>
            Email Alaa <ArrowUpRight />
          </a>
          <a href="https://www.linkedin.com/in/alaa-bashar-9526451a4/" target="_blank" rel="noopener" className="btn btn-ghost" onClick={closeAndGo}>
            LinkedIn
          </a>
        </div>
      </nav>
      <div className={"mobile-menu-backdrop" + (menuOpen ? " open" : "")} onClick={() => setMenuOpen(false)} />
    </React.Fragment>);

}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="container">
        <div className="hero-top">
          <Eyebrow>Junior in years but senior in mindset</Eyebrow>
          <h1>
            Product Manager shipping <em>agentic AI</em>{" "}
            <span className="kicker">from 0 → PMF.</span>
          </h1>
        </div>
        <div className="hero-cols">
          <div>
            <p className="hero-sub">
              Alaa is a computer engineer turned PM. He's currently driving an agentic-AI product through PMF at RunAnts —
              owning discovery, sprint execution, analytics (PostHog · AARRR), agent reliability, and GTM input.
              Recognized at Microsoft Egypt HQ for leading 250+ people on 15 initiatives.
            </p>
            <div className="hero-meta">
              <span className="meta-chip">
                <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.4" /><path d="M3 14 C3 11 5 9.5 8 9.5 C11 9.5 13 11 13 14" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
                Nasr City, Cairo · GMT+2
              </span>
              <span className="meta-chip">
                <svg viewBox="0 0 16 16" fill="none"><path d="M2 4 L8 9 L14 4 M2 4 L2 12 L14 12 L14 4 Z" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
                alaa.ali.bashar@gmail.com
              </span>
              <span className="meta-chip">
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--lime)", boxShadow: "0 0 8px var(--lime)" }}></span>
                Currently @ RunAnts
              </span>
            </div>
            <div className="hero-cta">
              <a href="mailto:alaa.ali.bashar@gmail.com" className="btn btn-primary">
                <Sparkle size={14} /> Hire me — let's talk
              </a>
              <a href="https://www.linkedin.com/in/alaa-bashar-9526451a4/" target="_blank" rel="noopener" className="btn btn-ghost">
                Connect on LinkedIn <ArrowUpRight />
              </a>
            </div>
          </div>
          <div>
            <div className="portrait-card">
              <img src={"assets/alaa-portrait.png"} alt="Alaa Bashar — Product Manager" />
            </div>
          </div>
        </div>
      </div>
    </header>);

}

function Marquee() {
  const items = ["Product Discovery", "PRD Writing", "User Research", "PostHog · AARRR", "Claude · Prompt Engineering", "Linear · Notion", "Figma Prototyping", "Agentic AI", "0→1 PMF"];
  const loop = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {loop.map((t, i) =>
        <React.Fragment key={i}>
            <span>✦</span>
            <span style={{ color: "var(--ink)" }}>{t}</span>
          </React.Fragment>
        )}
      </div>
    </div>);

}

function Metrics() {
  return (
    <section id="impact" className="metrics-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>01 · By the numbers</Eyebrow>
            <h2>What I've moved.</h2>
          </div>
          <p className="lede">
            Five years of compounding work — from engineering to BD to PM. Here's the impact dashboard,
            live since I started keeping score.
          </p>
        </div>

        <div className="metrics-frame">
          <div className="metrics-topbar">
            <div className="dots"><span /><span /><span /></div>
            <div className="title">alaa-bashar / impact.dashboard</div>
            <div className="live"><span className="live-dot" /> LIVE</div>
          </div>
          <div className="metrics-grid">
            {window.METRICS.map((m, i) =>
            <div className="metric" key={i}>
                <div>
                  <div className="label">{m.label}</div>
                  <div className="value display">
                    <Counter to={m.value} suffix={m.suffix} format={m.value >= 1000 ? "k" : "auto"} />
                  </div>
                  <Spark data={[3, 4, 3, 6, 5, 8, 7, 11, 10, 14, 13, 18].map((v) => v + i)} />
                </div>
                <div>
                  <p className="caption">{m.caption}</p>
                  <div className="trend">↗ {m.trend}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}

function CaseCard({ c, onOpen }) {
  const body =
  <React.Fragment>
      <div className="case-meta-row">
        <span>{c.org} · {c.role}</span>
        <span>{c.period}</span>
      </div>
      {c.photo && !c.featured &&
    <div className="case-photo">
          <img src={c.photo} alt={c.photoAlt || c.title} />
        </div>
    }
      <h3 className="case-title display-tight">{c.title}</h3>
      <p className="case-impact">{c.impactLine}</p>
      <div className="case-stats">
        {c.stats.map((s, i) =>
      <div className="case-stat" key={i}>
            <div className="num">{s.num}</div>
            <div className="lbl">{s.lbl}</div>
          </div>
      )}
      </div>
      <span className="case-cta">Open case <Arrow size={12} /></span>
    </React.Fragment>;


  return (
    <div className={"case-card" + (c.featured ? " featured" : "")} onClick={() => onOpen(c)} role="button" tabIndex={0}
    onKeyDown={(e) => {if (e.key === "Enter") onOpen(c);}}>
      {c.featured ?
      <React.Fragment>
          <div className="featured-left">{body}</div>
          <div className="featured-right"><FeaturedGraphic /></div>
        </React.Fragment> :
      body}
    </div>);

}

function Cases({ onOpen }) {
  return (
    <section id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>02 · Selected work</Eyebrow>
            <h2>Four bets,<br />compounding outcomes.</h2>
          </div>
          <p className="lede">
            Click any card for the full problem → action → impact breakdown,
            with metrics and what I'd do differently.
          </p>
        </div>
        <div className="cases-grid">
          {window.CASES.map((c) => <CaseCard key={c.id} c={c} onOpen={onOpen} />)}
        </div>
      </div>
    </section>);

}

function Recognition() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="recognition">
          <div className="recognition-photo">
            <img src={"assets/alaa-microsoft-podium.jpeg"} alt="Alaa speaking at Microsoft Egypt" />
            <span className="recognition-photo-tag">
              <span className="ms-mark">
                <span className="ms-sq" style={{ background: "#F25022" }}></span>
                <span className="ms-sq" style={{ background: "#7FBA00" }}></span>
                <span className="ms-sq" style={{ background: "#00A4EF" }}></span>
                <span className="ms-sq" style={{ background: "#FFB900" }}></span>
              </span>
              At Microsoft Egypt HQ
            </span>
          </div>
          <div className="recognition-body">
            <div className="recognition-press">
              <span className="press-chip"><Sparkle size={11} /> HQ RECOGNITION</span>
              <span className="press-chip">80+ ARTICLES</span>
              <span className="press-chip">6-EP PODCAST</span>
            </div>
            <div className="recognition-quote">
              "Recognized for outstanding leadership — led 250 individuals across cross-functional teams and delivered 15 successful projects."
            </div>
            <div className="recognition-byline">— Education Sector Lead, Egypt &amp; MENA · Microsoft Egypt HQ</div>
            <a className="media-tile" href="https://www.youtube.com/watch?v=NFg5grQRDKM&t=1s" target="_blank" rel="noopener">
              <div className="media-thumb">
                <img src={"assets/alaa-tv-interview.jpg"} alt="Alaa Bashar on Madrasetna TV" />
                <span className="media-play">▶</span>
              </div>
              <div className="media-meta">
                <div className="media-label"><span className="tv-dot"></span> ON-AIR · مدرستنا TV</div>
                <div className="media-sub">Featured TV interview · Egyptian national education channel</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>);

}

function Timeline() {
  return (
    <section id="track" className="timeline-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>04 · Track record</Eyebrow>
            <h2>The compounding loop.</h2>
          </div>
          <p className="lede">
            Engineering → leadership → sales → product. Each role left me with a different muscle —
            and a faster cycle from idea to impact.
          </p>
        </div>
        <div className="timeline">
          {window.TIMELINE.map((t, i) =>
          <React.Fragment key={i}>
              <div className="timeline-year">{t.year}</div>
              <div className="timeline-item">
                <h3 className="ti-role">{t.role}</h3>
                <div className="ti-org">{t.org}</div>
                <p className="ti-desc">{t.desc}</p>
                <div className="ti-period">{t.period}</div>
              </div>
            </React.Fragment>
          )}
        </div>
      </div>
    </section>);

}

function Stack() {
  return (
    <section id="stack" className="stack-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>05 · Stack</Eyebrow>
            <h2>How I'm wired.</h2>
          </div>
          <p className="lede">
            Discovery on one end, agent reliability on the other — every tool below is one I actually
            ship with, not just one I've read about.
          </p>
        </div>
        <div className="stack-grid">
          {window.STACK.map((s, i) =>
          <div className="stack-cat" key={i}>
              <h4>{s.cat}</h4>
              <div className="items">
                {s.items.map((it, j) => <span key={j}>{it}</span>)}
              </div>
            </div>
          )}
        </div>

        <div style={{ marginTop: 48 }}>
          <h4 style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "var(--lime)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}>
            Continuous learning · 2021 → 2026
          </h4>
          <div className="courses-row">
            {window.COURSES.map((c, i) =>
            <span className="course-pill" key={i}>
                <span className="icon"></span>
                {c}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>);

}

function Contact() {
  const cards = [
  { ctype: "EMAIL", cval: "alaa.ali.bashar@gmail.com", href: "mailto:alaa.ali.bashar@gmail.com", note: "Fastest path" },
  { ctype: "LINKEDIN", cval: "linkedin.com/in/alaa-bashar", href: "https://www.linkedin.com/in/alaa-bashar-9526451a4/", note: "Open to chat" },
  { ctype: "WHATSAPP", cval: "+20 155 518 2479", href: "https://wa.me/201555182479", note: "Cairo · GMT+2" }];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Eyebrow>06 · Let's build</Eyebrow>
        <h2 className="contact-headline display">
          Hiring a PM<br />who <em>ships?</em><br />That's the role.
        </h2>
        <div className="contact-grid">
          {cards.map((c, i) =>
          <a className="contact-card" href={c.href} target="_blank" rel="noopener" key={i}>
              <div className="ctype">{c.ctype}</div>
              <div className="cval">{c.cval}</div>
              <div className="carrow">{c.note} <ArrowUpRight size={11} /></div>
            </a>
          )}
        </div>
        <div className="contact-foot">
          <div className="col">
            <strong>Alaa Bashar</strong>
            <span>Product Manager · Computer Engineer</span>
            <span>Nasr City, Cairo · Egypt · GMT+2</span>
          </div>
          <div className="col" style={{ textAlign: "right" }}>
            <strong>Let's Disrupt Markets</strong>
            <span>Remote / Onsite / Hyprid</span>
            <span>Open to: PM, APM, AI PM roles</span>
          </div>
        </div>
      </div>
    </section>);

}

function FooterMini() {
  return (
    <div className="container footer-mini">
      <span>© {new Date().getFullYear()} Alaa Bashar — Built with Claude, Geist &amp; a lot of Linear tickets.</span>
      <span>v2026.05 · cairo</span>
    </div>);

}

Object.assign(window, { Nav, Hero, Marquee, Metrics, Cases, Recognition, Timeline, Stack, Contact, FooterMini });