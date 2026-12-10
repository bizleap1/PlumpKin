import { useLocation } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Mascot from '../components/common/Mascot';
import { formatPrice } from '../utils/brand';

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const order = state?.order || {
    reference: 'PK-DEMO-202601',
    customerName: 'Demo Parent',
    shippingLabel: 'Standard Prototype Delivery (Demo)',
    shippingCost: 0,
    subtotal: 40,
    total: 40,
    items: [],
  };

  return (
    <div className="py-14 sm:py-20 bg-warm-cream">
      <Container>
        <div className="mx-auto max-w-2xl rounded-card bg-peach-tint border border-soft-apricot/45 p-8 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <Mascot
              pose="shampoo"
              className="w-36 h-auto"
              label="Cheerful PlumpKin mascot celebrating your demo order"
            />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full bg-warm-cream px-3.5 py-1 font-sans text-xs font-bold text-natural-green border border-natural-green/20">
              Prototype Order Confirmation
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
              Thank you, {order.customerName}!
            </h1>
            <p className="font-sans text-base text-warm-cocoa/80">
              Sample Order Reference:{' '}
              <span className="font-bold text-warm-cocoa">{order.reference}</span>
            </p>
          </div>

          <p className="font-sans text-sm leading-relaxed text-warm-cocoa/75 max-w-lg mx-auto">
            This confirmation screen demonstrates the post-checkout experience. No real payment was
            processed and no order has been dispatched.
          </p>

          {order.items?.length > 0 && (
            <div className="text-left rounded-card bg-warm-cream p-5 space-y-3 border border-warm-cocoa/10">
              <h2 className="font-display text-base font-bold text-warm-cocoa">
                Sample Order Summary
              </h2>
              <ul className="divide-y divide-warm-cocoa/10 text-sm font-sans">
                {order.items.map((item) => (
                  <li key={item.id} className="py-2 flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-warm-cocoa/10 flex justify-between font-bold text-warm-cocoa">
                <span>Demo Total ({order.shippingLabel})</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button to="/shop" variant="primary">
              Continue Exploring
            </Button>
            <Button to="/" variant="secondary">
              Return Home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
