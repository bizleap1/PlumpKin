import Container from '../components/common/Container';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { useWishlist } from '../context/WishlistContext';
import { productService } from '../services/productService';

export default function WishlistPage() {
  const { wishlistIds, clearWishlist } = useWishlist();
  const allProducts = productService.getAllProducts();
  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="py-12 sm:py-16 bg-warm-cream">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-warm-cocoa/15 mb-10">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
              Saved Wishlist
            </h1>
            <p className="mt-2 font-sans text-base text-warm-cocoa/80">
              Keep your little one’s favourite essentials close by for later.
            </p>
          </div>
          {savedProducts.length > 0 && (
            <Button variant="secondary" size="sm" onClick={clearWishlist}>
              Clear Wishlist
            </Button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <EmptyState
            title="Save a little something you love."
            description="Tap the heart icon on any product to tuck it into your saved favourites list."
            actionLabel="Discover Favourites"
            actionTo="/shop"
            mascotPose="lotion"
          />
        ) : (
          <ProductGrid products={savedProducts} columns={4} />
        )}
      </Container>
    </div>
  );
}
