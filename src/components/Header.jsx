import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BRAND_NAME, NAV_LINKS } from '../constants/links';
import monogram from '../assets/logos/jm-monogram.png';

export default function Header() {
  const { pathname } = useLocation();
  const { itemCount, setIsOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [top, setTop] = useState(true);

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY < 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const over = pathname === '/' && top && !menu;

  return (
    <header className={`header ${over ? 'is-over' : ''}`}>
      <div className="header-row">
        <Link to="/" className="brand" aria-label={`${BRAND_NAME}, home`}>
          <img src={monogram} alt="" width="36" height="35" />
          <span>{BRAND_NAME}</span>
        </Link>
        <nav className={`nav ${menu ? 'is-open' : ''}`} id="menu" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
          ))}
        </nav>
        <button type="button" id="bag-button" className="bag-button" onClick={() => setIsOpen(true)} aria-label={`Open your bag, ${itemCount} items`}>
          Bag{itemCount > 0 && <span className="bag-count" key={itemCount}>{itemCount}</span>}
        </button>
        <button type="button" className="menu-button" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
          {menu ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
