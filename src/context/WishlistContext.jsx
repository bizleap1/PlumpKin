import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { showToast } = useToast();
  const [wishlistIds, setWishlistIds] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []));

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlistIds);
  }, [wishlistIds]);

  const isInWishlist = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (product) => {
      if (!product) return;
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`${product.name} removed from wishlist.`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`${product.name} saved to wishlist.`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      wishlistCount: wishlistIds.length,
      isInWishlist,
      toggleWishlist,
      clearWishlist,
    }),
    [wishlistIds, isInWishlist, toggleWishlist, clearWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return ctx;
}
