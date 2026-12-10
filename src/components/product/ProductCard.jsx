import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/brand';
import Button from '../common/Button';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex flex-col rounded-card bg-white border border-warm-cocoa/10 overflow-hidden transition-colors duration-brand hover:border-warm-cocoa/25">
      {/* Product Photography on Oat & Foam */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-oat-foam">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={`${product.name} prototype visual`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isBathCare && (
            <span className="inline-block rounded-full bg-sky-blue px-3 py-1 font-sans text-[11px] font-bold tracking-wide text-warm-cocoa">
              Bath Care
            </span>
          )}
          {!product.isBathCare && product.badge && (
            <span className="inline-block rounded-full bg-warm-pumpkin px-3 py-1 font-sans text-[11px] font-bold tracking-wide text-warm-cocoa">
              {product.badge}
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-brand ${
              wishlisted
                ? 'bg-warm-pumpkin border-warm-pumpkin text-warm-cocoa'
                : 'bg-warm-cream/95 border-warm-cocoa/15 text-warm-cocoa hover:bg-warm-cream'
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={wishlisted ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>

          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-warm-cocoa/15 bg-warm-cream/95 text-warm-cocoa hover:bg-warm-cream transition-colors duration-brand"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 bg-white">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-sans font-semibold text-warm-cocoa/65">
            <span>{product.categoryLabel}</span>
            <span>{product.size}</span>
          </div>

          <h3 className="mt-1.5 font-display text-[20px] sm:text-[22px] font-semibold leading-snug tracking-[-0.01em] text-warm-cocoa">
            <Link to={`/product/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>

          <p className="mt-1.5 font-sans text-[15px] sm:text-base font-normal leading-relaxed text-warm-cocoa/80 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-warm-cocoa/10 flex items-center justify-between gap-3">
          <span className="font-sans text-[18px] sm:text-[19px] font-semibold text-warm-cocoa">
            {formatPrice(product.price)}
          </span>
          <Button
            size="sm"
            variant="primary"
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.name} to bag`}
          >
            Add to Bag
          </Button>
        </div>
      </div>
    </article>
  );
}
