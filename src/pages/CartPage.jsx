import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import QuantitySelector from '../components/common/QuantitySelector';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/brand';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <div className="py-12 sm:py-16 bg-warm-cream">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-warm-cocoa/15 mb-10">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
              Shopping Bag
            </h1>
            <p className="mt-2 font-sans text-sm text-warm-cocoa/75">
              Prototype cart stored locally in your browser.
            </p>
          </div>
          {items.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearCart}>
              Clear Bag
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="Your basket needs a little love."
            description="Explore our bath washes, gentle shampoos, and lightweight lotions whenever you’re ready."
            actionLabel="Continue Shopping"
            actionTo="/shop"
            mascotPose="bath"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 divide-y divide-warm-cocoa/15 border-y border-warm-cocoa/15">
              {items.map((item) => (
                <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-5 sm:items-center">
                  <Link
                    to={`/product/${item.slug}`}
                    className="h-28 w-24 shrink-0 overflow-hidden rounded-btn bg-oat-foam border border-warm-cocoa/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 space-y-1">
                    <span className="font-sans text-xs font-semibold text-warm-cocoa/65">
                      {item.categoryLabel}
                    </span>
                    <h2 className="font-display text-xl font-bold text-warm-cocoa">
                      <Link to={`/product/${item.slug}`} className="hover:underline">
                        {item.name}
                      </Link>
                    </h2>
                    <p className="font-sans text-sm text-warm-cocoa/75">{item.size}</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <QuantitySelector
                      value={item.quantity}
                      onChange={(qty) => updateQuantity(item.id, qty)}
                    />
                    <span className="font-sans text-base font-bold text-warm-cocoa min-w-[72px] text-right">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-warm-cocoa/60 hover:text-warm-pumpkin p-1.5"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 rounded-card bg-oat-foam border border-warm-cocoa/10 p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-warm-cocoa">Order Summary</h2>
              <div className="space-y-3 font-sans text-sm">
                <div className="flex justify-between text-warm-cocoa/80">
                  <span>Subtotal</span>
                  <span className="font-bold text-warm-cocoa">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-warm-cocoa/75">
                  <span>Shipping</span>
                  <span>Calculated in Checkout Demo</span>
                </div>
              </div>
              <div className="pt-4 border-t border-warm-cocoa/10 flex justify-between items-baseline">
                <span className="font-sans text-base font-bold text-warm-cocoa">Estimated Total</span>
                <span className="font-display text-2xl font-bold text-warm-cocoa">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Button to="/checkout" variant="primary" size="lg" className="w-full">
                Continue to Checkout Demo
              </Button>
              <Link
                to="/shop"
                className="block text-center font-sans text-sm font-bold text-natural-green hover:underline"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </Container>
    </div>
  );
}
