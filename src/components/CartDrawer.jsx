import { useCart } from '../context/CartContext';

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function formatMoney(amount, currencyCode) {
  if (amount == null) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode || 'USD',
  }).format(Number(amount));
}

export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, cart, removeFromCart, checkout, loading } = useCart();

  return (
    <>
      <div
        className={'cart-scrim' + (drawerOpen ? ' is-open' : '')}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={'cart-drawer' + (drawerOpen ? ' is-open' : '')} aria-hidden={!drawerOpen}>
        <div className="cart-drawer-head">
          <span className="panel-title">Your Cart</span>
          <button className="icon-btn" aria-label="Close cart" onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-empty">Your cart is empty.</div>
        ) : (
          <div className="cart-lines">
            {lines.map((line) => {
              const merch = line.merchandise;
              return (
                <div key={line.id} className="cart-line">
                  <div
                    className="cart-line-media"
                    style={
                      merch.image ? { backgroundImage: `url("${merch.image.url}")` } : undefined
                    }
                  />
                  <div className="cart-line-info">
                    <div className="cart-line-name">{merch.product?.title}</div>
                    {merch.selectedOptions?.length > 0 && (
                      <div className="cart-line-variant">
                        {merch.selectedOptions.map((o) => o.value).join(' / ')}
                      </div>
                    )}
                    <div className="cart-line-meta">
                      <span>Qty {line.quantity}</span>
                      <span>{formatMoney(merch.price?.amount, merch.price?.currencyCode)}</span>
                    </div>
                  </div>
                  <button
                    className="cart-line-remove"
                    aria-label="Remove item"
                    onClick={() => removeFromCart(line.id)}
                  >
                    <CloseIcon />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="cart-drawer-foot">
          <div className="cart-subtotal">
            <span>Subtotal</span>
            <span>
              {formatMoney(
                cart?.cost?.subtotalAmount?.amount ?? 0,
                cart?.cost?.subtotalAmount?.currencyCode,
              )}
            </span>
          </div>
          <button
            type="button"
            className="btn btn-block"
            disabled={lines.length === 0 || loading}
            onClick={checkout}
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
