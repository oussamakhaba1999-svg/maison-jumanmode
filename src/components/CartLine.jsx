import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';
import Quantity from './Quantity';

export default function CartLine({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  return (
    <li className="line">
      <img src={item.image} alt="" width="72" height="88" />
      <div>
        <h3>{item.name}</h3>
        <p>{formatPrice(item.price * item.quantity)}</p>
        <div className="line-actions">
          <Quantity value={item.quantity} max={item.stock} onLess={() => decreaseQuantity(item.id)} onMore={() => increaseQuantity(item.id)} />
          <button type="button" className="text-button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}>Remove</button>
        </div>
      </div>
    </li>
  );
}
