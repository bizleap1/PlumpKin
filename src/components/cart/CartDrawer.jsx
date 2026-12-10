import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/brand';
import QuantitySelector from '../common/QuantitySelector';
import Button from '../common/Button';
import Mascot from '../common/Mascot';

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-warm-cocoa/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={closeDrawer}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-oat-foam border-l border-warm-cocoa/15 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-warm-cocoa/15 px-6 py-5 bg-warm-cream">
          <div>
            <h2 className="font-display text-xl font-bold text-warm-cocoa">
              Your Bag ({itemCount})
            </h2>
            <p className="font-sans text-xs text-warm-cocoa/70">
              Prototype bag saved locally in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 bg-warm-cream">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8">
              <Mascot pose="bath" className="w-36 h-auto mb-5" />
              <h3 className="font-display text-xl font-bold text-warm-cocoa">
                Your basket needs a little love.
              </h3>
              <p className="mt-2 font-sans text-sm text-warm-cocoa/75 max-w-xs">
                Explore our gentle bath washes, lightweight lotions, and keepsake gift sets.
              </p>
              <Button to="/shop" onClick={closeDrawer} className="mt-6" size="sm">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-warm-cocoa/10">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-btn bg-oat-foam border border-warm-cocoa/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-display text-base font-bold text-warm-cocoa hover:underline line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <p className="font-sans text-xs text-warm-cocoa/70">{item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-warm-cocoa/60 hover:text-warm-pumpkin p-1"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <QuantitySelector
                        size="sm"
                        value={item.quantity}
                        onChange={(qty) => updateQuantity(item.id, qty)}
                      />
                      <span className="font-sans text-sm font-bold text-warm-cocoa">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-warm-cocoa/15 bg-oat-foam px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-semibold text-warm-cocoa/80">
                Subtotal
              </span>
              <span className="font-display text-xl font-bold text-warm-cocoa">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button to="/cart" onClick={closeDrawer} variant="secondary" size="sm">
                View Bag
              </Button>
              <Button to="/checkout" onClick={closeDrawer} variant="primary" size="sm">
                Checkout Demo
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
