// LocalStorage helper that strictly stores only non-sensitive prototype cart/wishlist state
const STORAGE_KEYS = {
  CART: 'plumpkin_cart_v1',
  WISHLIST: 'plumpkin_wishlist_v1',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures gracefully
  }
}

export { STORAGE_KEYS };
