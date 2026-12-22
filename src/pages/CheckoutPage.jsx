import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { whatsapp } from '../constants/links';
import { formatPrice } from '../utils/currency';

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = items.map((i) => `- ${i.name} x${i.quantity}: ${formatPrice(i.price * i.quantity)}`);
    const text = ['Hello Maison Jumanmode, I would like to order:', ...lines, `Total: ${formatPrice(totalPrice)}`, '',
      `Name: ${f.get('name')}`, `Phone: ${f.get('phone')}`, `City: ${f.get('city')}`, `Address: ${f.get('address')}`].join('\n');
    window.open(whatsapp(text), '_blank', 'noopener');
  };
  if (!items.length) {
    return <main className="page"><section className="wrap narrow"><h1>Your order</h1><p>Your bag is empty.</p><Link className="btn" to="/shop">Shop handmade bags</Link></section></main>;
  }
  return (
    <main className="page">
      <section className="wrap contact">
        <div>
          <h1>Your order</h1>
          <ul className="summary">{items.map((i) => <li key={i.id}><span>{i.name} × {i.quantity}</span><span>{formatPrice(i.price * i.quantity)}</span></li>)}</ul>
          <p className="total"><span>Total, delivery included</span><span>{formatPrice(totalPrice)}</span></p>
        </div>
        <form onSubmit={send}>
          <label>Full name<input name="name" autoComplete="name" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
          <label>City<input name="city" autoComplete="address-level2" required /></label>
          <label>Address<input name="address" autoComplete="street-address" required /></label>
          <button className="btn">Order on WhatsApp</button>
          <p className="hint">This opens WhatsApp with your order ready. We confirm payment and delivery with you there.</p>
        </form>
      </section>
    </main>
  );
}
