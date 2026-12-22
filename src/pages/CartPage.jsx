import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartLine from '../components/CartLine';
import { formatPrice } from '../utils/currency';

export default function CartPage() {
  const { items, totalPrice } = useCart();
  return (
    <main className="page">
      <section className="wrap narrow">
        <h1>Your bag</h1>
        {items.length === 0 ? (
          <><p>Nothing here yet.</p><Link className="btn" to="/shop">Shop handmade bags</Link></>
        ) : (
          <>
            <ul className="lines">{items.map((i) => <CartLine key={i.id} item={i} />)}</ul>
            <p className="total"><span>Total, delivery included</span><span>{formatPrice(totalPrice)}</span></p>
            <div className="actions"><Link className="btn" to="/checkout">Order on WhatsApp</Link><Link className="btn btn-line" to="/shop">Keep shopping</Link></div>
          </>
        )}
      </section>
    </main>
  );
}
