import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, ArrowRight } from 'lucide-react';
import Modal from '../common/Modal';
import QuantitySelector from '../common/QuantitySelector';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/brand';

export default function QuickViewModal({ product, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [product?.id]);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const hasPrice = typeof product.price === 'number' && !Number.isNaN(product.price);

  const handleAddToCart = () => {
    addToCart(product, quantity, { openCart: false });
    setJustAdded(true);
    window.setTimeout(() => {
      onClose();
    }, 550);
  };

  return (
    <Modal isOpen={Boolean(product)} onClose={onClose} title="Quick View">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-start">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-card bg-oat-foam border border-warm-cocoa/10">
          <img
            src={product.images[0]}
            alt={`${product.name} product bottle visual`}
            width={900}
            height={1206}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-block rounded-btn px-3 py-1 font-sans text-xs font-bold ${
                product.isBathCare
                  ? 'bg-sky-mist text-warm-cocoa'
                  : 'bg-peach-tint text-warm-cocoa'
              }`}
            >
              {product.categoryLabel}
            </span>
            <span className="font-sans text-xs font-semibold text-warm-cocoa/70">
              {product.size}
            </span>
          </div>

          <h3 className="font-display text-[22px] sm:text-2xl font-semibold leading-snug tracking-[-0.01em] text-warm-cocoa">
            {product.name}
          </h3>

          <p className="font-sans text-[18px] sm:text-[20px] font-semibold text-warm-cocoa">
            {hasPrice ? formatPrice(product.price) : 'Price pending'}
          </p>

          <p className="font-sans text-base font-normal leading-relaxed text-warm-cocoa/90">
            {product.shortDescription}
          </p>

          {product.overview && (
            <p className="font-sans text-sm leading-relaxed text-warm-cocoa/80">
              {product.overview}
            </p>
          )}

          {product.ingredientsNote && (
            <div className="rounded-btn bg-oat-tint/80 border border-warm-cocoa/10 px-4 py-3">
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-warm-cocoa/70">
                Available Product Notes
              </p>
              <p className="mt-1 font-sans text-xs sm:text-[13px] leading-relaxed text-warm-cocoa/85">
                {product.ingredientsNote}
              </p>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} />

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-btn bg-warm-cocoa px-5 py-2.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream hover:bg-warm-cocoaDeep transition-colors duration-brand cursor-pointer"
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

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Save ${product.name} to wishlist`
              }
              aria-pressed={wishlisted}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-btn border transition-colors ${
                wishlisted
                  ? 'bg-warm-cream border-warm-pumpkin text-warm-pumpkin'
                  : 'border-warm-cocoa/20 text-warm-cocoa hover:bg-white'
              }`}
            >
              <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
          </div>

          <div className="pt-3 border-t border-warm-cocoa/10">
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-warm-cocoa underline underline-offset-4 hover:text-warm-pumpkin transition-colors"
            >
              <span>View Full Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
