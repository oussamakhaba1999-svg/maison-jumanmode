import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { dresses } from '../data/bridal';
import { whatsapp } from '../constants/links';
import { BEAD_COLOURS, makeBeads, reducedMotion } from '../lib/beads';

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);

/** Strings of pearls cover the two dresses and draw apart as the visitor scrolls. */
export default function PearlCurtain() {
  const wrap = useRef(null);
  const stage = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const cv = canvas.current;
    const g = cv.getContext('2d');
    const photos = [...stage.current.querySelectorAll('.curtain-photo img')];
    const hand = { x: 0, y: 0, tx: 0, ty: 0, force: 0, target: 0 };
    let raf = 0; let shown = 0; let seen = false; let d = null;

    const progress = () => {
      const b = wrap.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts just before the stage locks, ends with time left to look at the dresses
      return clamp((vh * 0.25 - b.top) / (b.height - vh * 1.35));
    };
    const layout = () => {
      const W = cv.clientWidth; const H = cv.clientHeight;
      if (!W) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const r = W < 700 ? 8 : Math.max(11, W / 125);
      cv.width = W * dpr; cv.height = H * dpr;
      const cols = Math.ceil(W / (r * 2.06)) + 1;
      d = { W, H, dpr, r, cols, rows: Math.ceil(H / (r * 1.94)) + 2, pearls: makeBeads(BEAD_COLOURS.pearl, r, dpr), glass: makeBeads(BEAD_COLOURS.crystal, r, dpr) };
      draw();
    };
    const draw = () => {
      const { W, H, dpr, r, cols, rows, pearls, glass } = d;
      g.clearRect(0, 0, cv.width, cv.height);
      const size = r * 2;
      const reach = Math.min(W * 0.16, 190);
      for (let c = 0; c < cols; c++) {
        const x0 = (c / (cols - 1)) * W;
        const side = x0 < W / 2 ? -1 : 1;
        const out = Math.abs(x0 - W / 2) / (W / 2); // 0 in the middle, 1 at the edge
        for (let i = 0; i < rows; i++) {
          const y = i * r * 1.94 + (c % 2) * r * 0.97 - r;
          const v = y / H;
          // the top of each string leads and the bottom follows
          const e = smooth(clamp(shown * 1.75 - v * 0.42 - out * 0.3));
          // open strings gather in a narrow bunch, tied in at two thirds of the height
          const bunch = W * (0.012 + 0.045 * Math.abs(v - 0.66));
          const open = side < 0 ? out * -r * 2 + (1 - out) * bunch : W + out * r * 2 - (1 - out) * bunch;
          let x = x0 + (open - x0) * e;
          x += Math.sin(v * 5 + c * 0.7 + shown * 16) * r * 1.5 * v * Math.sin(Math.PI * e);
          if (hand.force > 0.004) {
            const dx = x - hand.x;
            const near = Math.exp(-(dx * dx) / (reach * reach) - ((y - hand.y) / (H * 0.42)) ** 2);
            x += (dx < 0 ? -1 : 1) * near * hand.force * reach * 0.55 * Math.min(1, v * 2.4);
          }
          if (x < -r || x > W + r) continue;
          const crystal = (i * 5 + c * 3) % 17 === 0;
          g.drawImage((crystal ? glass : pearls)[(i + c * 2) % 5], (x - r) * dpr, (y - r) * dpr, size * dpr, size * dpr);
        }
      }
      const zoom = 1.16 - 0.16 * smooth(clamp(shown * 1.15));
      photos.forEach((p) => { p.style.transform = `scale(${zoom})`; });
    };
    const tick = () => {
      raf = 0;
      if (!d) return;
      const target = progress();
      shown += (target - shown) * 0.12;
      if (Math.abs(target - shown) < 0.0006) shown = target;
      hand.x += (hand.tx - hand.x) * 0.14;
      hand.y += (hand.ty - hand.y) * 0.14;
      hand.force += (hand.target - hand.force) * 0.07;
      draw();
      const busy = shown !== target || Math.abs(hand.target - hand.force) > 0.004 || Math.abs(hand.tx - hand.x) > 0.5 || Math.abs(hand.ty - hand.y) > 0.5;
      if (busy && seen) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && seen) raf = requestAnimationFrame(tick); };
    const move = (e) => {
      const b = cv.getBoundingClientRect();
      hand.tx = e.clientX - b.left; hand.ty = e.clientY - b.top;
      if (hand.force < 0.02) { hand.x = hand.tx; hand.y = hand.ty; }
      hand.target = 1;
      wake();
    };
    const leave = () => { hand.target = 0; wake(); };

    const el = stage.current;
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointercancel', leave);
    window.addEventListener('scroll', wake, { passive: true });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); });
    io.observe(wrap.current);
    const ro = new ResizeObserver(layout);
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener('scroll', wake);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointercancel', leave);
    };
  }, []);

  return (
    <section className="curtain" ref={wrap} aria-labelledby="curtain-title">
      <div className="curtain-stage" ref={stage}>
        <div className="curtain-text">
          <h2 id="curtain-title">Our bridal dresses</h2>
          <p>White gowns with sheer sleeves, to buy or to rent, fitted to you in three to four sessions.</p>
          <div className="actions"><Link className="btn btn-on" to="/bridal">See bridal dresses</Link></div>
        </div>
        <div className="curtain-dresses">
          {dresses.map((d) => (
            <article className="curtain-dress" key={d.name}>
              <div className="curtain-photo"><img src={d.image} alt={d.alt} width={d.width} height={d.height} loading="lazy" /></div>
              <a className="text-link" href={whatsapp(`Hello Maison Jumanmode, I would like to ask about ${d.name}.`)} target="_blank" rel="noreferrer" aria-label={`Ask about ${d.name}`}>Ask about this dress</a>
            </article>
          ))}
        </div>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
    </section>
  );
}
