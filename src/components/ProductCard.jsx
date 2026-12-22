import { useCart } from '../context/CartContext';
import { flyBead } from '../lib/beads';
import { formatPrice } from '../utils/currency';
import MorphLink from './MorphLink';

export default function ProductCard({ product }) {
  const { addToCart, items } = useCart();
  const inBag = items.find((i) => i.id === product.id)?.quantity ?? 0;
  const full = inBag >= product.stock;
  return (
    <article className="product">
      <MorphLink to={`/products/${product.id}`} className="product-photo" aria-label={product.name}>
        <img src={product.image} alt={product.alt} width={product.width} height={product.height} loading="lazy" />
      </MorphLink>
      <div className="product-info">
        <h3><MorphLink to={`/products/${product.id}`}>{product.name}</MorphLink></h3>
        <p>{formatPrice(product.price)}</p>
      </div>
      <button type="button" className="text-button" disabled={full} onClick={(e) => { flyBead(e.currentTarget); addToCart(product, 1); }}>
        {full ? 'All in your bag' : inBag ? `Add another (${inBag} in your bag)` : 'Add to bag'}
      </button>
    </article>
  );
}
