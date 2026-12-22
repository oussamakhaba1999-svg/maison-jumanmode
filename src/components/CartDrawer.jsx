import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';
import CartLine from './CartLine';

export default function CartDrawer() {
  const { isOpen, setIsOpen, items, totalPrice } = useCart();
  const { pathname } = useLocation();
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <dialog
      ref={ref} className="drawer" aria-labelledby="drawer-title"
      onClose={() => setIsOpen(false)}
      onClick={(e) => e.target === ref.current && setIsOpen(false)}
    >
      <div className="drawer-body">
        <div className="drawer-head">
          <h2 id="drawer-title">Your bag</h2>
          <button type="button" className="text-button" onClick={() => setIsOpen(false)}>Close</button>
        </div>
        {items.length === 0 ? (
          <div className="drawer-empty">
            <p>Nothing here yet.</p>
            <Link className="btn" to="/shop" onClick={() => setIsOpen(false)}>Shop handmade bags</Link>
          </div>
        ) : (
          <>
            <ul className="lines">{items.map((i) => <CartLine key={i.id} item={i} />)}</ul>
            <div className="drawer-foot">
              <p className="total"><span>Total</span><span>{formatPrice(totalPrice)}</span></p>
              <Link className="btn" to="/checkout">Order on WhatsApp</Link>
              <Link className="text-link" to="/cart">View your bag</Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
