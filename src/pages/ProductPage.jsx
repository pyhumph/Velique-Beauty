import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductBySlug, formatPrice } from '../data/products';
import { useSectionNav } from '../lib/sectionNav';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const goToSection = useSectionNav();
  const { addToCart, loading: cartLoading } = useCart();
  const [shadeIndex, setShadeIndex] = useState(() => {
    const idx = product?.shades?.findIndex((s) => s.available !== false) ?? 0;
    return idx === -1 ? 0 : idx;
  });
  const [addStatus, setAddStatus] = useState(null);

  if (!product) {
    return (
      <div className="section">
        <div style={{ font: '400 14px/1.6 var(--font-sans)', color: 'var(--ink-soft)' }}>
          Product not found.
        </div>
        <a
          href="/#catalog"
          className="btn"
          style={{ width: 190, marginTop: 20 }}
          onClick={(e) => {
            e.preventDefault();
            goToSection('catalog');
          }}
        >
          ← Back to Catalog
        </a>
      </div>
    );
  }

  const selectedShade = product.shades[shadeIndex] || product.shades[0];

  const handleAddToCart = async () => {
    setAddStatus(null);
    try {
      await addToCart(selectedShade.variantId, 1);
      setAddStatus({ type: 'success', text: 'Added to cart.' });
    } catch (e) {
      setAddStatus({ type: 'error', text: e.message });
    }
  };

  return (
    <div className="section">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        <div className="crumb">Home / Catalog / {product.cat}</div>
        <div className="product-page-grid">
          <div
            className="product-hero-media"
            style={{ backgroundImage: `url("${product.hero}")` }}
          />
          <div className="product-info">
            <div className="product-title">{product.name}</div>
            <div className="product-tagline">{product.tagline}</div>
            <div className="product-price-row">
              <span className="product-price">{formatPrice(product.price)}</span>
              <span className="detail-value">{product.variants}</span>
            </div>
            <div className="field-group">
              <div className="field-label">
                Shade — {selectedShade.name}
                {selectedShade.available === false && ' (Sold Out)'}
              </div>
              <div className="variant-row">
                {product.shades.map((shade, i) => (
                  <button
                    key={shade.name + i}
                    type="button"
                    className={
                      'variant-swatch' +
                      (i === shadeIndex ? ' is-selected' : '') +
                      (shade.available === false ? ' is-unavailable' : '')
                    }
                    style={{ background: shade.hex }}
                    aria-label={shade.name + (shade.available === false ? ' (sold out)' : '')}
                    disabled={shade.available === false}
                    onClick={() => setShadeIndex(i)}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              className="btn"
              style={{ width: 220, height: 48 }}
              disabled={cartLoading}
              onClick={handleAddToCart}
            >
              {cartLoading ? 'Adding…' : 'Add to Cart'}
            </button>
            {addStatus && (
              <div className={'cart-status is-' + addStatus.type}>{addStatus.text}</div>
            )}
          </div>
        </div>

        <div className="macro-grid">
          <div
            className="macro-media"
            style={{ backgroundImage: `url("${product.macro}")` }}
          />
          <div className="copy-block" style={{ gap: 12 }}>
            <div className="panel-title">Texture & Finish</div>
            <div className="finish-text">{product.finish}</div>
          </div>
        </div>

        <a
          href="/#catalog"
          className="btn btn-ghost"
          style={{ width: 190 }}
          onClick={(e) => {
            e.preventDefault();
            goToSection('catalog');
          }}
        >
          ← Back to Catalog
        </a>
      </div>
    </div>
  );
}
