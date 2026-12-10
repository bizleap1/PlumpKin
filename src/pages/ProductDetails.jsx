import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ZoomIn } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import QuantitySelector from '../components/common/QuantitySelector';
import Accordion from '../components/common/Accordion';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/brand';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = productService.getProductBySlug(slug);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setZoomOpen(false);
  }, [slug]);

  if (!product) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Product not found"
          description="We couldn’t find that product in the prototype catalogue."
          actionLabel="Browse Shop All"
          actionTo="/shop"
          mascotPose="shampoo"
        />
      </Container>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = productService.getRelatedProducts(product, 4);

  const accordionItems = [
    {
      id: 'overview',
      title: 'Product Overview',
      content: product.overview,
    },
    {
      id: 'ingredients',
      title: 'Ingredients',
      content: product.ingredientsNote,
    },
    {
      id: 'how-to-use',
      title: 'How to Use',
      content: product.howToUse,
    },
    {
      id: 'product-info',
      title: 'Product Information',
      content: product.productInfo,
    },
  ];

  const handleBuyNow = () => {
    addToCart(product, quantity, { openCart: false });
    navigate('/checkout');
  };

  return (
    <div className="py-10 sm:py-14 bg-warm-cream">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8 font-sans text-xs font-semibold text-warm-cocoa/70">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-warm-cocoa">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={`/collections/${product.category}`} className="hover:text-warm-cocoa">
                {product.categoryLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-bold text-warm-cocoa">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery on Oat & Foam */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card bg-oat-foam border border-warm-cocoa/10">
              <img
                src={product.images[activeImage]}
                alt={`${product.name} prototype view ${activeImage + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Inspect product image larger"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-btn bg-warm-cream/95 border border-warm-cocoa/15 px-3 py-2 font-sans text-xs font-bold text-warm-cocoa hover:bg-warm-cream"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-pressed={activeImage === idx}
                    className={`aspect-square overflow-hidden rounded-btn border-2 bg-oat-foam transition-colors ${
                      activeImage === idx
                        ? 'border-natural-green'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Link
                  to={`/collections/${product.category}`}
                  className={`inline-block rounded-full px-3 py-1 font-sans text-xs font-bold ${
                    product.isBathCare
                      ? 'bg-sky-blue text-warm-cocoa'
                      : 'bg-peach-tint text-warm-cocoa'
                  }`}
                >
                  {product.categoryLabel}
                </Link>
                <span className="font-sans text-sm font-semibold text-warm-cocoa/70">
                  {product.size}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
                {product.name}
              </h1>

              <p className="font-sans text-2xl font-bold text-warm-cocoa">
                {formatPrice(product.price)}
              </p>

              <p className="font-sans text-base leading-relaxed text-warm-cocoa/85 max-w-xl">
                {product.shortDescription}
              </p>
            </div>

            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <QuantitySelector value={quantity} onChange={setQuantity} />

                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 sm:flex-initial min-w-[180px]"
                >
                  Add to Bag
                </Button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={wishlisted}
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-btn border transition-colors ${
                    wishlisted
                      ? 'bg-warm-pumpkin border-warm-pumpkin text-warm-cocoa'
                      : 'border-warm-cocoa/20 bg-white text-warm-cocoa hover:bg-oat-foam'
                  }`}
                >
                  <Heart className="h-5 w-5" fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              <Button
                variant="secondary"
                size="md"
                onClick={handleBuyNow}
                className="w-full sm:w-auto min-w-[260px]"
              >
                Buy Now (Checkout Prototype)
              </Button>

              <p className="font-sans text-xs text-warm-cocoa/65">
                Prototype studio vessel shown for visual direction — finalized packaging will be
                confirmed at launch.
              </p>
            </div>

            <div className="pt-4">
              <Accordion items={accordionItems} defaultOpenId="overview" />
            </div>
          </div>
        </div>

        <section className="mt-20 pt-12 border-t border-warm-cocoa/15" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-2xl sm:text-3xl font-bold text-warm-cocoa mb-8">
            Pair with gentle favourites
          </h2>
          <ProductGrid products={related} columns={4} />
        </section>
      </Container>

      <Modal isOpen={zoomOpen} onClose={() => setZoomOpen(false)} title={product.name} maxWidth="max-w-2xl">
        <div className="overflow-hidden rounded-card bg-oat-foam">
          <img
            src={product.images[activeImage]}
            alt={`${product.name} enlarged prototype visual`}
            className="w-full h-auto max-h-[75vh] object-contain mx-auto"
          />
        </div>
      </Modal>
    </div>
  );
}
