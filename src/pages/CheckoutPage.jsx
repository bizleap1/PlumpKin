import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/brand';

const DEMO_SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Standard Prototype Delivery (Demo)', price: 0 },
  { id: 'express', label: 'Priority Prototype Delivery (Demo)', price: 8.0 },
];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [shippingId, setShippingId] = useState('standard');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Your basket needs a little love."
          description="Add a gentle PlumpKin product before trying the checkout prototype."
          actionLabel="Continue Shopping"
          actionTo="/shop"
          mascotPose="bath"
        />
      </Container>
    );
  }

  const selectedShipping =
    DEMO_SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) || DEMO_SHIPPING_OPTIONS[0];
  const total = subtotal + selectedShipping.price;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid email is required.';
    }
    if (!form.address.trim()) next.address = 'Delivery address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required.';
    return next;
  };

  const handlePlaceOrderDemo = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const sampleOrder = {
      reference: `PK-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: form.fullName.trim(),
      shippingLabel: selectedShipping.label,
      shippingCost: selectedShipping.price,
      subtotal,
      total,
      items: items.map((item) => ({ ...item })),
    };

    clearCart();
    navigate('/order-confirmation', { state: { order: sampleOrder } });
  };

  return (
    <div className="py-12 sm:py-16 bg-warm-cream">
      <Container>
        <div className="mb-8 border-b border-warm-cocoa/15 pb-6">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-natural-green mb-1.5">
            Checkout Prototype
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
            Review & Place Demo Order
          </h1>
          <p className="mt-2 font-sans text-sm text-warm-cocoa/80">
            This prototype does not collect payment card details or process live charges.
          </p>
        </div>

        <form onSubmit={handlePlaceOrderDemo} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <section className="rounded-card bg-white border border-warm-cocoa/10 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-warm-cocoa">
                1. Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-name" className="block font-sans text-xs font-bold text-warm-cocoa mb-1">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Priya Nair"
                    className="w-full rounded-btn border border-warm-cocoa/20 px-3.5 py-2.5 font-sans text-sm focus:border-natural-green focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-email" className="block font-sans text-xs font-bold text-warm-cocoa mb-1">
                    Email Address
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="parent@example.com"
                    className="w-full rounded-btn border border-warm-cocoa/20 px-3.5 py-2.5 font-sans text-sm focus:border-natural-green focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.email}</p>
                  )}
                </div>
              </div>
              <div>
                <label htmlFor="chk-phone" className="block font-sans text-xs font-bold text-warm-cocoa mb-1">
                  Phone Number (Optional)
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Optional for demo preview"
                  className="w-full rounded-btn border border-warm-cocoa/20 px-3.5 py-2.5 font-sans text-sm focus:border-natural-green focus:outline-none"
                />
              </div>
            </section>

            <section className="rounded-card bg-white border border-warm-cocoa/10 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-warm-cocoa">
                2. Delivery Address (Demo)
              </h2>
              <div>
                <label htmlFor="chk-address" className="block font-sans text-xs font-bold text-warm-cocoa mb-1">
                  Street Address
                </label>
                <input
                  id="chk-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="123 Maple Lane"
                  className="w-full rounded-btn border border-warm-cocoa/20 px-3.5 py-2.5 font-sans text-sm focus:border-natural-green focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.address}</p>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-city" className="block font-sans text-xs font-bold text-warm-cocoa mb-1">
                    City
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Demo City"
                    className="w-full rounded-btn border border-warm-cocoa/20 px-3.5 py-2.5 font-sans text-sm focus:border-natural-green focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.city}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-zip" className="block font-sans text-xs font-bold text-warm-cocoa mb-1">
                    Postal Code
                  </label>
                  <input
                    id="chk-zip"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="10001"
                    className="w-full rounded-btn border border-warm-cocoa/20 px-3.5 py-2.5 font-sans text-sm focus:border-natural-green focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </section>

            <section className="rounded-card bg-white border border-warm-cocoa/10 p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-warm-cocoa">
                3. Demonstration Shipping Selection
              </h2>
              {DEMO_SHIPPING_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-center justify-between rounded-btn border p-4 cursor-pointer transition-colors ${
                    shippingId === option.id
                      ? 'border-natural-green bg-sage-mist'
                      : 'border-warm-cocoa/15 hover:bg-oat-tint'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingOption"
                      checked={shippingId === option.id}
                      onChange={() => setShippingId(option.id)}
                      className="accent-natural-green"
                    />
                    <span className="font-sans text-sm font-bold text-warm-cocoa">
                      {option.label}
                    </span>
                  </span>
                  <span className="font-sans text-sm font-bold text-warm-cocoa">
                    {option.price === 0 ? 'Demo $0.00' : formatPrice(option.price)}
                  </span>
                </label>
              ))}
            </section>
          </div>

          <aside className="lg:col-span-5 rounded-card bg-oat-foam border border-warm-cocoa/10 p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-warm-cocoa">Order Summary</h2>
            <ul className="divide-y divide-warm-cocoa/10">
              {items.map((item) => (
                <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-12 rounded-btn object-cover border border-warm-cocoa/10 shrink-0 bg-warm-cream"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-warm-cocoa truncate">
                        {item.name}
                      </p>
                      <p className="font-sans text-xs text-warm-cocoa/70">
                        Qty {item.quantity} · {item.size}
                      </p>
                    </div>
                  </div>
                  <span className="font-sans text-sm font-bold text-warm-cocoa shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 border-t border-warm-cocoa/10 pt-4 font-sans text-sm">
              <div className="flex justify-between text-warm-cocoa/80">
                <span>Subtotal</span>
                <span className="font-bold text-warm-cocoa">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-warm-cocoa/80">
                <span>Prototype Shipping</span>
                <span className="font-bold text-warm-cocoa">
                  {formatPrice(selectedShipping.price)}
                </span>
              </div>
              <div className="flex justify-between items-baseline border-t border-warm-cocoa/10 pt-3">
                <span className="font-bold text-base text-warm-cocoa">Total (Demo)</span>
                <span className="font-display text-2xl font-bold text-warm-cocoa">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Place Order Demo
            </Button>
          </aside>
        </form>
      </Container>
    </div>
  );
}
