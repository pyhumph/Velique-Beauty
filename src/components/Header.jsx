import { useState } from 'react';
import { NAV } from '../data/products';
import { useSectionNav, useGoHome } from '../lib/sectionNav';
import { useCart } from '../context/CartContext';

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const goToSection = useSectionNav();
  const goHome = useGoHome();
  const { itemCount, setDrawerOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (hash) => {
    setMenuOpen(false);
    goToSection(hash);
  };

  return (
    <div className="site-header">
      <div className="site-header-row">
        <button className="brand-mark" onClick={goHome}>
          Velique
        </button>

        <nav className={'main-nav' + (menuOpen ? ' is-open' : '')}>
          {NAV.map((item) => (
            <a
              key={item.hash}
              href={'/#' + item.hash}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.hash);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <form
            className="search-form"
            onSubmit={(e) => e.preventDefault()}
            role="search"
          >
            <SearchIcon />
            <input type="text" placeholder="Search products" aria-label="Search products" />
          </form>
          <button className="icon-btn" aria-label="Search" onClick={() => handleNav('catalog')}>
            <SearchIcon />
          </button>
          <button className="icon-btn" aria-label="View cart" onClick={() => setDrawerOpen(true)}>
            <CartIcon />
            <span className="cart-badge">{itemCount}</span>
          </button>
          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
    </div>
  );
}
