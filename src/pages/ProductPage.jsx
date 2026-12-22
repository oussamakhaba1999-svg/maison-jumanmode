import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import Quantity from '../components/Quantity';
import { flyBead } from '../lib/beads';
import { formatPrice } from '../utils/currency';
import NotFoundPage from './NotFoundPage';

export default function ProductPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart, items } = useCart();
  useEffect(() => { setQuantity(1); }, [id]);
  const index = products.findIndex((p) => p.id === id);
  if (index < 0) return <NotFoundPage />;
  const product = products[index];
  const others = [1, 2, 3].map((n) => products[(index + n) % products.length]);
  const left = product.stock - (items.find((i) => i.id === id)?.quantity ?? 0);

  return (
    <main className="page">
      <section className="wrap detail">
        <div className="detail-photo">
          <img src={product.image} alt={product.alt} width={product.width} height={product.height} style={{ viewTransitionName: 'bag-photo' }} />
        </div>
        <div className="detail-text">
          <Link className="text-link" to="/shop">All handmade bags</Link>
          <h1>{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <p><strong>Made with</strong> {product.materials.join(', ').toLowerCase()}.</p>
          {product.limitedEdition && <p>Limited edition{product.stock <= 5 ? `, ${product.stock} in stock` : ''}.</p>}
          {left > 0 ? (
            <div className="actions">
              <Quantity value={Math.min(quantity, left)} max={left} onLess={() => setQuantity(Math.max(1, quantity - 1))} onMore={() => setQuantity(Math.min(left, quantity + 1))} />
              <button type="button" className="btn" onClick={(e) => { flyBead(e.currentTarget); addToCart(product, Math.min(quantity, left)); setQuantity(1); }}>Add to bag</button>
            </div>
          ) : <p>All our stock of this piece is in your bag. <Link className="text-link" to="/cart">View your bag</Link></p>}
        </div>
      </section>
      <section className="wrap ask" aria-labelledby="more-title">
        <h2 id="more-title">You may also like</h2>
        <div className="shelf shelf-3">{others.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </main>
  );
}
