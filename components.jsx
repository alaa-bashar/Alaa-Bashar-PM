// Small shared UI bits
const { useState, useEffect, useRef } = React;

function Sparkle({ size = 16, color = "currentColor" }) {
  return (
    <svg className="sparkle" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 1 L13.8 9.5 L22.5 12 L13.8 14.5 L12 23 L10.2 14.5 L1.5 12 L10.2 9.5 Z" fill={color} />
    </svg>
  );
}

function Arrow({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M2 8 L13 8 M9 4 L13 8 L9 12" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpRight({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M4 12 L12 4 M6 4 L12 4 L12 10" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dot() {
  return <span className="dot" />;
}

// Animated counter that runs once when scrolled into view
function Counter({ to, suffix = "", duration = 1400, format = "auto" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(to * eased);
            if (p < 1) requestAnimationFrame(tick);
            else setVal(to);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const fmt = (n) => {
    if (format === "k" || (format === "auto" && to >= 1000)) {
      if (to >= 1000) {
        const k = n / 1000;
        return k >= 10 ? Math.round(k) + "K" : (k.toFixed(1).replace(/\.0$/, "")) + "K";
      }
    }
    return Math.round(n).toString();
  };

  return (
    <span ref={ref}>
      {fmt(val)}
      <span className="suffix">{suffix}</span>
    </span>
  );
}

// Inline mini sparkline for the metrics card
function Spark({ data = [3, 5, 4, 7, 6, 9, 8, 12], w = 60, h = 22, color = "#C8FF4D" }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pad = 2;
  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / Math.max(1, (max - min))) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg className="spark" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <span className="eyebrow">
      <Dot />
      {children}
    </span>
  );
}

// "Featured" stamp graphic for the featured case
function FeaturedGraphic() {
  return (
    <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
      <rect x="0" y="0" width="220" height="220" rx="22" fill="#0B1410" />
      <circle cx="110" cy="110" r="74" fill="#C8FF4D" />
      <path d="M110 30 L116 100 L186 110 L116 120 L110 190 L104 120 L34 110 L104 100 Z" fill="#0B1410" opacity="0.85" />
      <text x="110" y="208" textAnchor="middle" fill="#C8FF4D" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2">PMF · 0→1</text>
    </svg>
  );
}

Object.assign(window, { Sparkle, Arrow, ArrowUpRight, Dot, Counter, Spark, Eyebrow, FeaturedGraphic });
