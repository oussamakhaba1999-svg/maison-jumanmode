import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import HangingBag from '../components/HangingBag';
import BeadByBead from '../components/BeadByBead';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import { galleryBags, heroBags } from '../data/atelier';
import { bridal } from '../data/bridal';
import { socialLinks, whatsapp } from '../constants/links';
import { BEAD_COLOURS, reducedMotion } from '../lib/beads';
import portrait from '../assets/images/bridal-portrait.webp';
import atelier from '../assets/images/atelier.webp';

const beadStyle = ([light, mid, dark]) => ({ '--b1': light, '--b2': mid, '--b3': dark });

function Hero({ bag, setBag }) {
  const flood = useRef(null);
  const [field, setField] = useState(bag.field);

  const choose = (next, e) => {
    if (next.id === bag.id) return;
    const el = flood.current;
    const hero = el.parentElement.getBoundingClientRect();
    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + 22 - hero.left;
    const y = b.top + b.height / 2 - hero.top;
    setBag(next);
    if (reducedMotion() || !el.animate) return setField(next.field);
    el.getAnimations().forEach((a) => a.cancel());
    setField(bag.field);
    el.style.background = next.field;
    const r = Math.hypot(Math.max(x, hero.width - x), Math.max(y, hero.height - y));
    el.animate(
      [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }],
      { duration: 850, easing: 'cubic-bezier(.3,.1,.2,1)' }
    ).onfinish = () => setField(next.field);
  };

  return (
    <section className="hero" style={{ background: field }}>
      <div className="hero-flood" ref={flood} aria-hidden="true" />
      <div className="hero-text">
        <h1>Art you carry</h1>
        <p>Beaded bags and bridal couture, made by hand in Morocco since 2022.</p>
        <div className="actions">
          <Link className="btn btn-on" to="/shop">Shop handmade bags</Link>
          <Link className="btn btn-line" to="/bridal">See bridal dresses</Link>
        </div>
        <fieldset className="picker">
          <legend>Pick a bead</legend>
          {heroBags.map((b) => (
            <button key={b.id} type="button" aria-pressed={b.id === bag.id} onClick={(e) => choose(b, e)}>
              <span className="bead" style={beadStyle(b.bead)} />{b.name}
            </button>
          ))}
        </fieldset>
      </div>
      <HangingBag bags={heroBags} active={bag} />
    </section>
  );
}

function Rail() {
  const rail = useRef(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = rail.current;
    const end = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= end - 4) return setAt(products.length - 1);
    const kids = [...el.children];
    const mid = el.scrollLeft + el.clientWidth * 0.3;
    setAt(Math.max(0, kids.findLastIndex((k) => k.offsetLeft - el.offsetLeft <= mid)));
  };
  const go = (i) => {
    const el = rail.current;
    const pad = parseFloat(getComputedStyle(el).paddingLeft);
    el.scrollTo({ left: el.children[i].offsetLeft - el.offsetLeft - pad, behavior: reducedMotion() ? 'auto' : 'smooth' });
  };
  return (
    <section className="rail-section" aria-labelledby="rail-title">
      <div className="wrap split-head">
        <h2 id="rail-title">Handmade bags</h2>
        <Link className="text-link" to="/shop">See all bags</Link>
      </div>
      <div className="rail" ref={rail} onScroll={onScroll} tabIndex={0} role="group" aria-label="Bags, scroll sideways">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <div className="strand">
        {products.map((p, i) => (
          <button key={p.id} type="button" onClick={() => go(i)} aria-label={`Go to ${p.name}`} aria-current={i === at}>
            <span className="bead" style={beadStyle(BEAD_COLOURS[p.bead])} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [bag, setBag] = useState(heroBags[0]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--field', bag.field);
    root.style.setProperty('--ink-on', bag.ink);
    root.style.setProperty('--accent', bag.id === 'noir' ? bag.ink : bag.field);
    return () => ['--field', '--ink-on', '--accent'].forEach((v) => root.style.removeProperty(v));
  }, [bag]);

  return (
    <main>
      <Hero bag={bag} setBag={setBag} />
      <Rail />
      <BeadByBead colour={bag.bead} />

      <section className="bridal-home" aria-labelledby="bridal-title">
        <img className="veil" src={portrait} width="1154" height="836" loading="lazy" alt="Portrait beside an embroidered wedding dress, with the Maison Jumanmode bridal couture signature" />
        <div>
          <h2 id="bridal-title">{bridal.name}</h2>
          <p>Sparkling beadwork, sheer long sleeves and a train two metres long. Handcrafted by the maison, and available to buy or to rent.</p>
          <div className="actions">
            <Link className="btn" to="/bridal">See bridal dresses</Link>
            <a className="btn btn-line" href={whatsapp('Hello Maison Jumanmode, I would like to book a bridal consultation.')} target="_blank" rel="noreferrer">Book a consultation</a>
          </div>
        </div>
      </section>

      <section className="wrap promise" aria-labelledby="promise-title">
        <img src={atelier} width="844" height="1262" loading="lazy" alt="Sewing lace on a Singer machine in the atelier, with a Maison Jumanmode tag in front" />
        <div>
          <h2 id="promise-title">From our hands to yours</h2>
          <dl>
            <div><dt>Wrapped with care</dt><dd>Each bag is packed to protect the beadwork and arrives in our signature wrapping.</dd></div>
            <div><dt>Free worldwide delivery</dt><dd>For bags, bridal and evening wear.</dd></div>
            <div><dt>With you on the day</dt><dd>Brides get three to four fittings, alterations, and help with dressing on the wedding day.</dd></div>
            <div><dt>A signed piece</dt><dd>Every bag comes with a handwritten certificate of authenticity.</dd></div>
          </dl>
        </div>
      </section>

      <section className="wrap gallery-section" aria-labelledby="gallery-title">
        <div className="split-head">
          <h2 id="gallery-title">More from the atelier</h2>
          <a className="text-link" href={socialLinks.instagram} target="_blank" rel="noreferrer">Follow @jumanmode1</a>
        </div>
        <div className="shelf shelf-4">
          {galleryBags.map((b) => (
            <figure key={b.id}>
              <img src={b.image} alt={b.alt} width={b.width} height={b.height} loading="lazy" />
              <figcaption>{b.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
