import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { showToast } = useToast();
  const [items, setItems] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, items);
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (product, quantity = 1, { openCart = true } = {}) => {
      if (!product) return;
      const safeQty = Math.max(1, Number(quantity) || 1);
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + safeQty } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            size: product.size,
            categoryLabel: product.categoryLabel,
            image: product.images?.[0] || '',
            quantity: safeQty,
          },
        ];
      });
      showToast(`${product.name} added to your bag.`);
      if (openCart) {
        setIsDrawerOpen(true);
      }
    },
    [showToast]
  );

  const addMultipleToCart = useCallback(
    (productsList, { openCart = false } = {}) => {
      const validProducts = (productsList || []).filter(Boolean);
      if (validProducts.length === 0) return;

      setItems((prev) => {
        const next = [...prev];
        validProducts.forEach((product) => {
          const idx = next.findIndex((item) => item.id === product.id);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              size: product.size,
              categoryLabel: product.categoryLabel,
              image: product.images?.[0] || '',
              quantity: 1,
            });
          }
        });
        return next;
      });

      const count = validProducts.length;
      showToast(
        count === 1
          ? `${validProducts[0].name} added to your bag.`
          : `${count} care routine products added to your bag.`
      );
      if (openCart) {
        setIsDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      showToast('Item removed from your bag.');
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: nextQuantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addToCart,
      addMultipleToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addToCart,
      addMultipleToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
