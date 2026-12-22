import { useEffect, useRef } from 'react';
import { makeBeads, reducedMotion } from '../lib/beads';

/**
 * A photo framed in beads that hangs from two bead straps.
 * It swings when dragged, when the visitor taps it, and when the bag changes.
 */
export default function HangingBag({ bags, active }) {
  const root = useRef(null);
  const swing = useRef(null);
  const canvas = useRef(null);
  const card = useRef(null);
  const sim = useRef(null);

  useEffect(() => {
    const still = reducedMotion();
    const el = root.current;
    const g = canvas.current.getContext('2d');
    const s = {
      angle: still ? 0 : -0.34, speed: 0, bend: 0, bendSpeed: 0,
      drag: null, raf: 0, last: 0, born: performance.now(),
      sprites: null, old: null, changed: -1e9, points: [], dims: null, colour: active.bead,
    };
    sim.current = s;

    const layout = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const cw = card.current.offsetWidth;
      const ch = card.current.offsetHeight;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.current.width = W * dpr;
      canvas.current.height = H * dpr;
      const r = Math.max(7, cw / 40);
      const left = card.current.offsetLeft;
      const top = card.current.offsetTop;
      s.dims = { W, H, dpr, r };
      s.sprites = makeBeads(s.colour, r, dpr);
      // frame
      const pts = [];
      const along = (x0, y0, x1, y1) => {
        const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / (r * 1.92));
        for (let i = 0; i < n; i++) pts.push({ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n, k: 0 });
      };
      for (const o of [0, r * 1.75]) {
        const l = left - o; const t = top - o; const R = left + cw + o; const b = top + ch + o;
        along(l, t, R, t); along(R, t, R, b); along(R, b, l, b); along(l, b, l, t);
      }
      // straps: k is how freely the bead can bend away from the straight line
      const straps = [];
      for (const side of [-1, 1]) {
        const x0 = W / 2 + side * cw * 0.13; const x1 = W / 2 + side * cw * 0.4;
        const y1 = top - r * 2.6;
        const n = Math.round(Math.hypot(x1 - x0, y1) / (r * 1.92));
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          straps.push({ x: x0 + (x1 - x0) * t, y: y1 * t, k: Math.sin(Math.PI * t) });
        }
      }
      s.points = [...straps, ...pts];
      draw(performance.now());
    };

    const draw = (now) => {
      if (!s.dims) return;
      const { W, H, dpr, r } = s.dims;
      g.clearRect(0, 0, W * dpr, H * dpr);
      const age = still ? 1e9 : now - s.born;
      const since = now - s.changed;
      const n = s.points.length;
      for (let i = 0; i < n; i++) {
        const p = s.points[i];
        // beads are threaded one after another on first load
        const t = Math.min(1, Math.max(0, (age - (i / n) * 950) / 260));
        if (!t) continue;
        // straps fade out below the menu so its links stay readable
        g.globalAlpha = Math.min(1, Math.max(0, (p.y - 60) / 56));
        const size = r * 2 * (t < 1 ? 1 - (1 - t) ** 3 : 1);
        const set = s.old && since < (p.y / H) * 620 ? s.old : s.sprites;
        g.drawImage(set[(i * 7) % 5], (p.x + s.bend * p.k - size / 2) * dpr, (p.y - size / 2) * dpr, size * dpr, size * dpr);
      }
      g.globalAlpha = 1;
      if (s.old && since > 700) s.old = null;
      swing.current.style.transform = `rotate(${-s.angle}rad)`;
    };

    const tick = (now) => {
      const dt = Math.min(0.032, (now - (s.last || now)) / 1000);
      s.last = now;
      if (s.drag) {
        s.speed += ((s.drag.angle - s.angle) * 130 - s.speed * 17) * dt;
      } else {
        s.speed += (-9.5 * Math.sin(s.angle) - s.speed * 0.75) * dt;
      }
      s.angle += s.speed * dt;
      s.bendSpeed += ((-s.speed * 15 - s.bend) * 60 - s.bendSpeed * 6) * dt;
      s.bend += s.bendSpeed * dt;
      draw(now);
      const moving = s.drag || s.old || now - s.born < 1400 || Math.abs(s.angle) + Math.abs(s.speed) + Math.abs(s.bend) / 20 > 0.002;
      s.raf = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) s.last = 0;
    };
    s.wake = () => { if (!s.raf && !still) { s.last = 0; s.raf = requestAnimationFrame(tick); } };
    s.redraw = () => draw(performance.now());

    const at = (e) => {
      const b = el.getBoundingClientRect();
      return Math.atan2(e.clientX - (b.left + b.width / 2), Math.max(80, e.clientY - b.top));
    };
    const down = (e) => {
      if (still || e.button) return;
      s.drag = { from: at(e) - s.angle, angle: s.angle, x: e.clientX, moved: false };
      card.current.setPointerCapture(e.pointerId);
      s.wake();
    };
    const move = (e) => {
      if (!s.drag) return;
      if (Math.abs(e.clientX - s.drag.x) > 4) s.drag.moved = true;
      s.drag.angle = Math.max(-0.62, Math.min(0.62, at(e) - s.drag.from));
    };
    const up = (e) => {
      if (!s.drag) return;
      const tapped = !s.drag.moved;
      const b = card.current.getBoundingClientRect();
      s.drag = null;
      if (tapped) s.speed += e.clientX > b.left + b.width / 2 ? -1.1 : 1.1;
      s.wake();
    };
    const c = card.current;
    c.addEventListener('pointerdown', down);
    c.addEventListener('pointermove', move);
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    layout();
    s.wake();
    return () => { cancelAnimationFrame(s.raf); ro.disconnect(); sim.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const s = sim.current;
    if (!s?.dims) return;
    s.old = reducedMotion() ? null : s.sprites;
    s.colour = active.bead;
    s.sprites = makeBeads(active.bead, s.dims.r, s.dims.dpr);
    s.changed = performance.now();
    s.speed += s.angle > 0 ? -1.3 : 1.3;
    s.redraw();
    s.wake();
  }, [active]);

  return (
    <div className="hanging" ref={root}>
      <div className="hanging-swing" ref={swing}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="hanging-card" ref={card}>
          {bags.map((bag, i) => (
            <img
              key={bag.id} src={bag.image} alt={bag.id === active.id ? bag.alt : ''} aria-hidden={bag.id !== active.id}
              width={bag.width} height={bag.height} draggable="false" fetchpriority={i ? 'low' : 'high'}
              className={bag.id === active.id ? 'is-on' : ''} style={{ objectPosition: bag.focus }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
