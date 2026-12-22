/** Draws one faceted glass bead per variant into small canvases, so frames only copy images. */
export function makeBeads([light, mid, dark], radius, dpr = 1, variants = 5) {
  return Array.from({ length: variants }, (_, v) => {
    const size = Math.ceil(radius * 2 * dpr);
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const r = size / 2;
    const base = g.createRadialGradient(r * 0.68, r * 0.6, r * 0.08, r, r, r);
    base.addColorStop(0, light);
    base.addColorStop(0.42, mid);
    base.addColorStop(1, dark);
    g.beginPath();
    g.arc(r, r, r * 0.97, 0, Math.PI * 2);
    g.fillStyle = base;
    g.fill();
    g.clip();
    // facets
    const turn = v * 0.5;
    for (let i = 0; i < 6; i++) {
      const a = turn + (i * Math.PI) / 3;
      g.beginPath();
      g.moveTo(r + Math.cos(a) * r * 0.42, r + Math.sin(a) * r * 0.42);
      g.lineTo(r + Math.cos(a - 0.5) * r, r + Math.sin(a - 0.5) * r);
      g.lineTo(r + Math.cos(a + 0.5) * r, r + Math.sin(a + 0.5) * r);
      g.closePath();
      g.fillStyle = i % 2 ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.12)';
      g.fill();
    }
    // glint
    g.beginPath();
    g.ellipse(r * 0.66, r * 0.56, r * 0.2, r * 0.13, -0.6, 0, Math.PI * 2);
    g.fillStyle = `rgba(255,255,255,${v === 2 ? 0.98 : 0.72})`;
    g.fill();
    return c;
  });
}

export const BEAD_COLOURS = {
  crystal: ['#ffffff', '#cfd6df', '#7f8896'],
  jet: ['#9b9bb0', '#24232d', '#000000'],
  pearl: ['#ffffff', '#ece3d4', '#a89a86'],
  pink: ['#ffd7ee', '#e26bb0', '#7d2a66'],
};

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A bead drops from the pressed button into the bag counter in the header. */
export function flyBead(from) {
  const target = document.getElementById('bag-button');
  if (!from || !target || reducedMotion() || !from.animate) return;
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const el = document.createElement('span');
  el.className = 'bead flying-bead';
  document.body.append(el);
  const x0 = a.left + a.width / 2 - 11;
  const y0 = a.top - 11;
  const x1 = b.left + b.width / 2 - 11;
  const y1 = b.top + b.height / 2 - 11;
  el.animate(
    [
      { transform: `translate(${x0}px, ${y0}px) scale(0.4)` },
      { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 60}px) scale(1.25)`, offset: 0.5 },
      { transform: `translate(${x1}px, ${y1}px) scale(0.5)` },
    ],
    { duration: 650, easing: 'cubic-bezier(.45,.05,.35,1)' }
  ).onfinish = () => el.remove();
}
