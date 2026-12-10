import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/brand';
import QuantitySelector from '../common/QuantitySelector';

function MascotHoverAccents({ type }) {
  if (type === 'wash') {
    return (
      <div className="pointer-events-none absolute -inset-3 overflow-visible" aria-hidden="true">
        <span className="absolute -left-2 bottom-7 h-3 w-3 rounded-full border border-sky-blue/70 bg-white/75 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1 motion-reduce:hidden" />
        <span className="absolute left-1 -top-2 h-2 w-2 rounded-full border border-sky-blue/75 bg-white/80 opacity-0 translate-y-2 transition-all delay-75 duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1.5 motion-reduce:hidden" />
        <span className="absolute right-0 top-1 h-3.5 w-3.5 rounded-full border border-sky-blue/65 bg-white/70 opacity-0 translate-y-2 transition-all delay-100 duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1 motion-reduce:hidden" />
        <span className="absolute -right-1 bottom-9 h-2 w-2 rounded-full bg-sky-blue/45 opacity-0 translate-y-1.5 transition-all delay-75 duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1 motion-reduce:hidden" />
      </div>
    );
  }

  if (type === 'shampoo') {
    return (
      <div className="pointer-events-none absolute -inset-2 overflow-visible" aria-hidden="true">
        <span className="absolute left-1 top-0 h-3 w-3 rounded-full border border-warm-cocoa/15 bg-warm-cream/95 opacity-0 translate-y-1 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1 motion-reduce:hidden" />
        <span className="absolute left-5 -top-2 h-3.5 w-3.5 rounded-full border border-warm-cocoa/15 bg-white/95 opacity-0 translate-y-1 transition-all delay-75 duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1.5 motion-reduce:hidden" />
        <span className="absolute right-2 top-0 h-2.5 w-2.5 rounded-full border border-warm-cocoa/15 bg-warm-cream/95 opacity-0 translate-y-1 transition-all delay-100 duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1 motion-reduce:hidden" />
      </div>
    );
  }

  return null;
}

export default function CollectionProductCard({ config, product, onQuickView }) {
  const { items, addToCart, updateQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const cartItem = items.find((item) => item.id === product.id);
  const hasPrice = typeof product.price === 'number' && !Number.isNaN(product.price);

  const handleAddToCart = () => {
    addToCart(product, 1, { openCart: false });
    setJustAdded(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  const mascotMotionClass =
    config.interactionType === 'lotion'
      ? 'transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-2 motion-reduce:transform-none'
      : 'transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none';

  return (
    <article className="group flex h-full flex-col">
      {/* Compact Color-Treated Product Stage (~320–360px on standard desktop, preserving 3:4 bottle ratio) */}
      <div
        className={`relative h-[270px] sm:h-[300px] md:h-[285px] lg:h-[325px] xl:h-[350px] 2xl:h-[360px] w-full overflow-hidden rounded-[10px] ${config.stageBg} px-3 pt-11 pb-3 sm:px-4 sm:pt-12 sm:pb-3.5 flex items-center justify-center`}
      >
        {/* Top Row: Understated Step Label + Top-Right Wishlist Toggle */}
        <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
          <span className="inline-block rounded-[6px] bg-warm-cream/95 px-2.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-warm-cocoa">
            {config.stepLabel}
          </span>

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            aria-pressed={wishlisted}
            className={`inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border transition-colors duration-200 cursor-pointer ${
              wishlisted
                ? 'bg-warm-cream border-warm-pumpkin/45 text-warm-pumpkin'
                : 'bg-warm-cream/95 border-warm-cocoa/15 text-warm-cocoa hover:bg-white'
            }`}
          >
            <Heart
              className="h-4 w-4 transition-transform duration-200 active:scale-90"
              fill={wishlisted ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Product Bottle Photography (Exact 3:4 bottle proportions without cropping or stretching) */}
        <Link
          to={`/product/${product.slug}`}
          aria-label={`View ${config.displayTitle} product details`}
          className="relative z-10 block h-full aspect-[3/4] max-w-[78%] overflow-hidden rounded-[8px] bg-oat-foam/60"
        >
          <img
            src={product.images[0]}
            alt={`${product.name} studio bottle visual`}
            width={900}
            height={1206}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />

          {config.secondaryImage && (
            <img
              src={config.secondaryImage}
              alt=""
              aria-hidden="true"
              width={config.secondaryWidth}
              height={config.secondaryHeight}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover ${
                config.secondaryPosition || 'object-center'
              } opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:hidden`}
            />
          )}
        </Link>

        {/* Small Supporting Product-Specific Mascot Illustration (Proportionally scaled & clear) */}
        <div
          className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-20 w-[56px] sm:w-[64px] md:w-[58px] lg:w-[68px] xl:w-[74px]"
          aria-hidden="true"
        >
          <div className="relative">
            <MascotHoverAccents type={config.interactionType} />
            <img
              src={config.mascotImage}
              alt=""
              width={config.mascotWidth}
              height={config.mascotHeight}
              loading="lazy"
              decoding="async"
              className={`relative z-10 w-full h-auto object-contain select-none ${mascotMotionClass}`}
            />
          </div>
        </div>
      </div>

      {/* Product Information & Purchasing Controls */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px] font-sans">
          <span className="font-normal text-warm-cocoa/75">{config.supportingLine}</span>
          <span className="font-normal text-warm-cocoa/60 shrink-0">{product.size}</span>
        </div>

        <h3 className="mt-1 font-display text-[20px] sm:text-[22px] lg:text-[23px] font-semibold leading-snug tracking-[-0.01em] text-warm-cocoa">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-warm-pumpkin transition-colors duration-200"
          >
            {config.displayTitle}
          </Link>
        </h3>

        <p className="mt-1 font-sans text-[15px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/80 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Price + Inline Bag Quantity Control + Full-Width Add to Cart */}
        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-[18px] sm:text-[19px] font-semibold text-warm-cocoa">
              {hasPrice ? formatPrice(product.price) : 'Price pending'}
            </span>

            {cartItem && (
              <div className="flex items-center gap-2">
                <span className="font-sans text-xs font-normal text-warm-cocoa/70">In bag</span>
                <QuantitySelector
                  size="sm"
                  min={0}
                  value={cartItem.quantity}
                  onChange={(nextQty) => updateQuantity(product.id, nextQty)}
                />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!hasPrice}
            aria-label={`Add ${product.name} to cart`}
            className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-btn bg-warm-cocoa px-5 py-2.5 sm:py-3 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream transition-colors duration-200 hover:bg-warm-cocoaDeep disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <div className="mt-2.5 pt-2 border-t border-warm-cocoa/10 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="inline-flex items-center gap-1.5 font-sans text-[13px] sm:text-[14px] font-medium text-warm-cocoa/80 hover:text-warm-cocoa transition-colors duration-200 cursor-pointer"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Quick View</span>
            </button>

            <Link
              to={`/product/${product.slug}`}
              className="group/link inline-flex items-center gap-1 font-sans text-[13px] sm:text-[14px] font-medium text-warm-cocoa hover:text-warm-pumpkin transition-colors duration-200"
            >
              <span>View Product Details</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
