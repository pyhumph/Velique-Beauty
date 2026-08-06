import { useEffect, useRef, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  PRODUCTS,
  CATEGORIES,
  LIFESTYLE_IMAGES,
  FILM,
  HERO_IMAGE,
  ABOUT_IMAGE,
  formatPrice,
} from '../data/products';

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 7h11v9H2z" strokeLinejoin="round" />
      <path d="M13 10h4l4 3v3h-8v-6Z" strokeLinejoin="round" />
      <circle cx="6.5" cy="18" r="1.6" />
      <circle cx="16.5" cy="18" r="1.6" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 9V4M4 9h5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.6 15A8 8 0 1 0 6 7.5L4 9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d="M4 12a8 8 0 1 1 3.2 6.4L4 19l1-3.4A7.96 7.96 0 0 1 4 12Z"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d="M12 21s7-6.1 7-11.4A7 7 0 0 0 5 9.6C5 14.9 12 21 12 21Z"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.6" r="2.4" />
    </svg>
  );
}

const SERVICES = [
  {
    title: 'Shipping',
    icon: <TruckIcon />,
    note: 'Free U.S. shipping on orders over $35. Most orders leave our warehouse within 1–2 business days and arrive in 3–5.',
  },
  {
    title: 'Returns',
    icon: <ReturnIcon />,
    note: '14-day returns on unopened items. If something arrives damaged or wrong, we make it right at no cost to you.',
  },
  {
    title: 'Support',
    icon: <SupportIcon />,
    note: "Real humans, real answers — hello@veliquebeauty.com. We typically reply within one business day.",
  },
];

function ProductCard({ product }) {
  const handleEnter = (e) => {
    const v = e.currentTarget.querySelector('video');
    if (!v) return;
    v.style.opacity = '1';
    v.play().catch(() => {});
  };
  const handleLeave = (e) => {
    const v = e.currentTarget.querySelector('video');
    if (!v) return;
    v.style.opacity = '0';
    v.pause();
  };

  return (
    <div className="product-card" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <Link
        to={'/product/' + product.slug}
        className="product-media"
        style={{ backgroundImage: `url("${product.img}")` }}
      >
        {product.video && (
          <video
            src={product.video}
            muted
            loop
            playsInline
            preload="none"
            className="product-video"
          />
        )}
        {product.note && <div className="corner-note">{product.note}</div>}
      </Link>
      <Link to={'/product/' + product.slug} className="product-name">
        {product.name}
      </Link>
      <div className="product-meta-row">
        <span>{product.variants}</span>
        <span className="price-chip">{formatPrice(product.price)}</span>
      </div>
      <div className="btn btn-ghost btn-block" style={{ height: 44 }}>
        Add to Cart
      </div>
    </div>
  );
}

export default function HomePage() {
  const [tab, setTab] = useState('Mascara');
  const location = useLocation();
  const heroLoopRef = useRef(null);

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, [location.hash]);

  useEffect(() => {
    const v = heroLoopRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  const products = PRODUCTS.filter((p) => p.cat === tab);

  return (
    <div>
      {/* HERO */}
      <div id="home" className="section">
        <div className="hero-frame">
          <img src={HERO_IMAGE} alt="Velique mascara and lip gloss on a warm blush backdrop" className="hero-img" />
          <div className="hero-overlay" />
          <div className="hero-eyebrow">New · Silk Fiber Collection</div>
          <div className="hero-headline">Lashes That Lift. Lips That Stay.</div>
          <div className="hero-subhead">
            Silk-fiber mascaras and non-stick lip gloss, formulated for the way you actually wear makeup.
          </div>
          <a
            href="/#catalog"
            className="btn hero-cta"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Shop Now
          </a>
        </div>
      </div>

      {/* CATALOG */}
      <div id="catalog" className="section">
        <div className="section-head section-head--center">
          <span className="eyebrow">The Edit</span>
          <h2 className="section-heading">Best Sellers</h2>
          <p className="section-sub">
            Six formulas, endlessly repurchased. Start with what everyone asks about.
          </p>
        </div>
        <div className="tabs-row">
          {CATEGORIES.map((label) => (
            <div
              key={label}
              className={'tab' + (label === tab ? ' is-active' : '')}
              onClick={() => setTab(label)}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>

      {/* SERVICE */}
      <div id="service" className="section section--alt">
        <div className="section-head section-head--center">
          <span className="eyebrow">Why Velique</span>
          <h2 className="section-heading">Built Around You</h2>
        </div>
        <div className="service-grid">
          {SERVICES.map((s) => (
            <div key={s.title} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <div className="service-title">{s.title}</div>
              <div className="service-note">{s.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LIFESTYLE + FILM */}
      <div className="section">
        <div className="section-head section-head--center">
          <span className="eyebrow">In The Wild</span>
          <h2 className="section-heading">Life With Velique</h2>
        </div>
        <div className="lifestyle-grid">
          {LIFESTYLE_IMAGES.map((img) => (
            <div
              key={img.caption}
              className="lifestyle-tile"
              style={{ backgroundImage: `url("${img.src}")` }}
            >
              <div className="corner-note">{img.caption}</div>
            </div>
          ))}
        </div>

        <div className="section-head section-head--center" style={{ marginTop: 64 }}>
          <span className="eyebrow">See It In Motion</span>
          <h2 className="section-heading">Watch It Work</h2>
        </div>
        <div className="film-grid">
          <div className="film-box">
            <video
              src={FILM.cinematicAd}
              controls
              muted
              loop
              playsInline
              preload="none"
              className="film-video"
            />
            <div className="corner-note-top">Featured film</div>
          </div>
          <div className="film-box">
            <video
              src={FILM.ugcAd}
              controls
              muted
              loop
              playsInline
              preload="none"
              className="film-video"
            />
            <div className="corner-note-top">Real customers</div>
          </div>
          <div className="hero-loop-col">
            <div className="hero-loop-box">
              <video
                ref={heroLoopRef}
                src={FILM.heroLoop}
                autoPlay
                muted
                loop
                playsInline
                className="hero-loop-video"
              />
            </div>
            <div className="hero-loop-note">
              Hover any product card in the catalog above to see it in motion.
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <div id="about" className="section section--alt">
        <div className="about-grid">
          <div className="about-media">
            <img src={ABOUT_IMAGE} alt="Velique lip gloss tubes on draped silk" className="about-img" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">Our Story</span>
            <h2 className="about-title">Made For The Five-Minute Face</h2>
            <p className="about-text">
              Velique started with a simple frustration: mascara that flakes by noon and gloss that
              glues your lips shut. So we spent two years working with silk-fiber polymers and
              non-stick emulsions until we landed on formulas that actually hold up — through
              workdays, weddings, and everything in between.
            </p>
            <p className="about-text">
              Every product is cruelty-free, dermatologist-tested, and made to layer effortlessly
              into whatever five minutes you have.
            </p>
            <a
              href="/#catalog"
              className="btn"
              style={{ width: 210, marginTop: 8 }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Shop the Collection
            </a>
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div id="contact" className="section">
        <div className="section-head section-head--center">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-heading">Contact Us</h2>
        </div>
        <div className="contact-grid">
          <form className="contact-panel" onSubmit={(e) => e.preventDefault()}>
            <div className="panel-title">Send a Message</div>
            <div className="field-group">
              <label className="field-label" htmlFor="contact-name">
                Name
              </label>
              <input id="contact-name" className="field-input" placeholder="Your name" required />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className="field-input"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                className="field-input"
                style={{ height: 120 }}
                placeholder="How can we help?"
                required
              />
            </div>
            <button type="submit" className="btn" style={{ width: 190 }}>
              Send Message
            </button>
          </form>
          <div className="contact-panel">
            <div className="panel-title">Business Details</div>
            <div className="field-group">
              <div className="field-label">Email</div>
              <div className="detail-value">hello@veliquebeauty.com</div>
            </div>
            <div className="field-group">
              <div className="field-label">Phone</div>
              <div className="detail-value">+1 (512) 555-0148</div>
            </div>
            <div className="field-group">
              <div className="field-label">Address</div>
              <div className="detail-value">118 Rosewood Ave, Austin, TX 78701</div>
            </div>
            <div className="field-group">
              <div className="field-label">Hours</div>
              <div className="detail-value">Mon–Fri, 9am–6pm CT</div>
            </div>
            <div className="map-placeholder">
              <PinIcon />
              Austin, Texas
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
