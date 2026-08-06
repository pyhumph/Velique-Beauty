import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { addCartLines, createCart, fetchCart, removeCartLines } from '../lib/shopify';

const CART_ID_KEY = 'velique_cart_id';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Restore an existing cart on load so it survives a page refresh.
  useEffect(() => {
    const existingId = localStorage.getItem(CART_ID_KEY);
    if (!existingId) return;
    fetchCart(existingId)
      .then((restored) => {
        if (restored) {
          setCart(restored);
        } else {
          localStorage.removeItem(CART_ID_KEY);
        }
      })
      .catch(() => {
        localStorage.removeItem(CART_ID_KEY);
      });
  }, []);

  const addToCart = useCallback(
    async (variantId, quantity = 1) => {
      if (!variantId) {
        const err = new Error(
          "This item isn't linked to a Shopify variant yet — swap in real Storefront product data to enable checkout.",
        );
        setError(err.message);
        throw err;
      }

      setLoading(true);
      setError(null);
      try {
        const lines = [{ merchandiseId: variantId, quantity }];
        const nextCart = cart
          ? await addCartLines(cart.id, lines)
          : await createCart(lines);

        setCart(nextCart);
        localStorage.setItem(CART_ID_KEY, nextCart.id);
        setDrawerOpen(true);
        return nextCart;
      } catch (e) {
        setError(e.message);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [cart],
  );

  const removeFromCart = useCallback(
    async (lineId) => {
      if (!cart) return;
      setLoading(true);
      setError(null);
      try {
        const nextCart = await removeCartLines(cart.id, [lineId]);
        setCart(nextCart);
      } catch (e) {
        setError(e.message);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [cart],
  );

  const checkout = useCallback(() => {
    if (cart?.checkoutUrl) {
      window.location.href = cart.checkoutUrl;
    }
  }, [cart]);

  const value = useMemo(
    () => ({
      cart,
      lines: cart?.lines ?? [],
      itemCount: cart?.totalQuantity ?? 0,
      loading,
      error,
      drawerOpen,
      setDrawerOpen,
      addToCart,
      removeFromCart,
      checkout,
    }),
    [cart, loading, error, drawerOpen, addToCart, removeFromCart, checkout],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
