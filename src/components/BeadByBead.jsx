import { useEffect, useRef, useState } from 'react';
import { BEAD_COLOURS, makeBeads, reducedMotion } from '../lib/beads';

const HOURS = 40;

/** Bag shape made of bead positions, in units where one bead is 1 wide. */
function bagShape() {
  const beads = [];
  const cols = 25; const rows = 17;
  for (let y = 0; y < rows; y++) {
    const inset = (1 - y / (rows - 1)) * 1.6;
    const n = cols - (y % 2);
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      const px = -cols / 2 + inset + u * (cols - inset * 2);
      const v = Math.abs(px) + y * 1.35;
      const flap = Math.abs(v - 11.5) < 0.72 && y < 9;
      beads.push({ x: px, y: y * 0.87, crystal: flap, order: 0.12 + (1 - y / rows) * 0.5 });
    }
  }
  for (const [rad, n] of [[7.6, 25], [8.55, 28], [6.65, 22]]) {
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * (i / n);
      beads.push({ x: Math.cos(a) * rad, y: -0.9 - Math.sin(a) * rad * 1.12, crystal: false, order: 0.62 + 0.14 * (1 - Math.abs(i / n - 0.5) * 2) });
    }
  }
  return beads;
}

/** As the visitor scrolls, loose beads gather row by row into a finished bag. */
export default function BeadByBead({ colour }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const [hour, setHour] = useState(1);
  const bead = colour.join();

  useEffect(() => {
    const still = reducedMotion();
    const cv = canvas.current;
    const g = cv.getContext('2d');
    let raf = 0; let shown = still ? 1 : 0; let d = null; let seen = false;
    // Fixed pseudo-random scatter so beads fall the same way every time.
    const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
    const beads = bagShape();

    const progress = () => {
      if (still) return 1;
      const b = wrap.current.getBoundingClientRect();
      return Math.min(1, Math.max(0, (window.innerHeight * 0.35 - b.top) / (b.height - window.innerHeight * 0.95)));
    };
    const layout = () => {
      const W = cv.clientWidth; const H = cv.clientHeight; const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!W) return;
      cv.width = W * dpr; cv.height = H * dpr;
      const u = Math.min(W / 29, (H - 120) / 25);
      d = { W, H, dpr, u, main: makeBeads(bead.split(','), u / 2, dpr), glass: makeBeads(BEAD_COLOURS.crystal, u / 2, dpr) };
      draw(shown);
    };
    const draw = (p) => {
      const { W, H, dpr, u } = d;
      g.clearRect(0, 0, cv.width, cv.height);
      const cx = W / 2; const top = (H + (W < 700 ? 0 : 72)) / 2 - u * 1.8;
      beads.forEach((b, i) => {
        const t = Math.min(1, Math.max(0, (p - b.order - rnd(i, 3) * 0.06 + 0.12) / 0.22));
        const e = 1 - (1 - t) ** 3;
        const drift = (1 - e) * p * 60;
        const x0 = rnd(i, 1) * W; const y0 = rnd(i, 2) * H + drift;
        const x = x0 + (cx + b.x * u - x0) * e;
        const y = y0 + (top + b.y * u - y0) * e - Math.sin(Math.PI * e) * H * 0.06;
        const size = u * (0.62 + 0.4 * e);
        g.globalAlpha = 0.45 + 0.55 * e;
        g.drawImage((b.crystal ? d.glass : d.main)[i % 5], (x - size / 2) * dpr, (y - size / 2) * dpr, size * dpr, size * dpr);
      });
      g.globalAlpha = 1;
    };
    const tick = () => {
      raf = 0;
      if (!d) return;
      const target = progress();
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.0008) shown = target;
      draw(shown);
      setHour(Math.max(1, Math.min(HOURS, Math.round((shown / 0.92) * HOURS))));
      if (shown !== target && seen) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && seen) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); });
    io.observe(wrap.current);
    const ro = new ResizeObserver(layout);
    ro.observe(cv);
    window.addEventListener('scroll', wake, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('scroll', wake); };
  }, [bead]);

  return (
    <section className="making" ref={wrap} aria-labelledby="making-title">
      <div className="making-stage">
        <div className="making-text">
          <h2 id="making-title">Made bead by bead</h2>
          <p>
            Every bag starts as loose crystal, glass beads and natural agate. Our artisans in Morocco thread them by
            hand, one row at a time. Each piece takes more than {HOURS} hours.
          </p>
          <p className="making-hour" aria-hidden="true">Hour <span>{hour}</span></p>
        </div>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
    </section>
  );
}
