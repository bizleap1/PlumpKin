import { useMemo, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { productService } from '../../services/productService';
import { formatPrice } from '../../utils/brand';
import mascotBodyWash from '../../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../../assets/mascot/mascot-body-lotion.webp';

const ROUTINE_STEPS = [
  {
    stepNumber: 'Step 1',
    verb: 'Splash',
    label: 'Body Wash',
    slug: 'cloud-soft-body-wash',
    description: 'Gentle daily bubbles to cleanse without drying.',
    circleBg: 'bg-sky-mist border-sky-blue/30',
    mascot: mascotBodyWash,
    mascotAlt: 'PlumpKin mascot bathing in warm suds',
    width: 276,
    height: 344,
  },
  {
    stepNumber: 'Step 2',
    verb: 'Lather',
    label: 'Cleansing Shampoo',
    slug: 'gentle-cleansing-shampoo',
    description: 'Soft, easy-rinse foam for little curls and scalps.',
    circleBg: 'bg-oat-tint border-warm-cocoa/12',
    mascot: mascotShampoo,
    mascotAlt: 'PlumpKin mascot with fluffy shampoo foam',
    width: 291,
    height: 343,
  },
  {
    stepNumber: 'Step 3',
    verb: 'Moisturise',
    label: 'Body Lotion',
    slug: 'everyday-pumpkin-body-lotion',
    description: 'Lightweight post-towel softness before cosy pyjamas.',
    circleBg: 'bg-peach-tint border-soft-apricot/40',
    mascot: mascotBodyLotion,
    mascotAlt: 'PlumpKin mascot wrapped in a soft bath towel',
    width: 281,
    height: 310,
  },
];

export default function DailyCareRoutine() {
  const { addMultipleToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const stepsWithProducts = useMemo(() => {
    return ROUTINE_STEPS.map((step) => ({
      ...step,
      product: productService.getProductBySlug(step.slug),
    }));
  }, []);

  const availableProducts = useMemo(
    () => stepsWithProducts.map((s) => s.product).filter(Boolean),
    [stepsWithProducts]
  );

  const allHavePrices = availableProducts.every(
    (p) => typeof p.price === 'number' && !Number.isNaN(p.price)
  );

  const totalPrice = useMemo(
    () => availableProducts.reduce((sum, p) => sum + (Number(p.price) || 0), 0),
    [availableProducts]
  );

  const handleShopRoutine = () => {
    if (availableProducts.length === 0) return;
    addMultipleToCart(availableProducts, { openCart: false });
    setJustAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  return (
    <section
      aria-labelledby="daily-routine-heading"
      className="w-full bg-warm-cream pt-4 pb-14 sm:pt-5 sm:pb-20 lg:pt-6 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[13px] font-medium uppercase tracking-[1.5px] text-warm-cocoa/75">
            Daily Care Routine
          </p>
          <h2
            id="daily-routine-heading"
            style={{ fontSize: 'clamp(1.875rem, 1.5rem + 1.2vw, 2.75rem)' }}
            className="mt-2.5 font-display font-semibold leading-[1.2] tracking-[-0.015em] text-warm-cocoa"
          >
            Three little steps. One happy routine.
          </h2>
          <p className="mt-3 font-sans text-[16px] sm:text-[18px] font-normal leading-relaxed text-warm-cocoa/80">
            From first splash to cosy bedtime cuddles with our little pumpkin friend.
          </p>
        </div>

        {/* Visually Connected Sequence */}
        <div className="relative mt-12 sm:mt-14">
          {/* Desktop Connecting Line */}
          <div
            className="pointer-events-none hidden md:block absolute top-[72px] left-[17%] right-[17%] border-t border-dashed border-warm-cocoa/25"
            aria-hidden="true"
          />

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {stepsWithProducts.map((step) => (
              <li
                key={step.slug}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`relative flex h-36 w-36 items-center justify-center rounded-full border ${step.circleBg} p-5`}
                >
                  <img
                    src={step.mascot}
                    alt={step.mascotAlt}
                    width={step.width}
                    height={step.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto object-contain select-none"
                  />
                </div>

                <p className="mt-5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-warm-cocoa/70">
                  {step.stepNumber} &middot; {step.verb}
                </p>

                <h3 className="mt-1.5 font-display text-[21px] sm:text-[22px] font-medium text-warm-cocoa">
                  <Link
                    to={`/product/${step.slug}`}
                    className="hover:text-warm-pumpkin transition-colors"
                  >
                    {step.verb} — {step.label}
                  </Link>
                </h3>

                <p className="mt-1.5 font-sans text-[15px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/80 max-w-xs">
                  {step.description}
                </p>

                {step.product && (
                  <p className="mt-2 font-sans text-xs sm:text-[13px] font-normal text-warm-cocoa/75">
                    {step.product.size} &middot; {formatPrice(step.product.price)}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Routine Action Row */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-warm-cocoa/10">
          <div className="font-sans text-sm sm:text-[16px] font-normal text-warm-cocoa/85">
            Complete 3-Step Routine:{' '}
            <strong className="font-semibold text-[18px] text-warm-cocoa">
              {allHavePrices ? formatPrice(totalPrice) : 'Price pending'}
            </strong>
          </div>

          <button
            type="button"
            onClick={handleShopRoutine}
            disabled={availableProducts.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-btn bg-warm-cocoa px-7 py-3.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream transition-colors duration-200 hover:bg-warm-cocoaDeep disabled:opacity-50 cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Routine Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Shop the Routine</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
