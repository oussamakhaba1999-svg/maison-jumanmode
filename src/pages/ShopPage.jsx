import { useMemo, useState } from 'react';
import products from '../data/products';
import { galleryBags, heroBags } from '../data/atelier';
import { whatsapp } from '../constants/links';
import ProductCard from '../components/ProductCard';

const SORTS = {
  maison: { label: 'Our order', fn: () => 0 },
  low: { label: 'Price, low to high', fn: (a, b) => a.price - b.price },
  high: { label: 'Price, high to low', fn: (a, b) => b.price - a.price },
};

export default function ShopPage() {
  const [sort, setSort] = useState('maison');
  const list = useMemo(() => [...products].sort(SORTS[sort].fn), [sort]);
  return (
    <main className="page">
      <div className="wrap split-head">
        <h1>Handmade bags</h1>
        <label className="sort">Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <div className="wrap shelf shelf-3">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>

      <section className="wrap ask" aria-labelledby="ask-title">
        <h2 id="ask-title">Other bags by the atelier</h2>
        <p>These have no online price. Message us and we will tell you what is available.</p>
        <div className="shelf shelf-4">
          {[...heroBags, ...galleryBags].map((b) => (
            <article key={b.id} className="product">
              <img src={b.image} alt={b.alt} width={b.width} height={b.height} loading="lazy" />
              <div className="product-info"><h3>{b.name}</h3></div>
              <a className="text-link" href={whatsapp(`Hello Maison Jumanmode, is the ${b.name} beaded bag available?`)} target="_blank" rel="noreferrer">Ask about this bag</a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
