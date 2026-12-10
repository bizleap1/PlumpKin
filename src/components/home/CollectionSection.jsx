import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { productService } from '../../services/productService';
import CollectionProductCard from '../collection/CollectionProductCard';
import QuickViewModal from '../product/QuickViewModal';
import mascotBodyWash from '../../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../../assets/mascot/mascot-body-lotion.webp';

const COLLECTION_CONFIG = [
  {
    slug: 'cloud-soft-body-wash',
    displayTitle: 'Body Wash',
    stepLabel: '01 — SPLASH',
    supportingLine: 'Little splashes of joy.',
    stageBg: 'bg-sky-mist',
    mascotImage: mascotBodyWash,
    mascotWidth: 276,
    mascotHeight: 344,
    interactionType: 'wash',
    useSecondaryHover: true,
    secondaryWidth: 1080,
    secondaryHeight: 602,
    secondaryPosition: 'object-[64%_50%]',
  },
  {
    slug: 'gentle-cleansing-shampoo',
    displayTitle: 'Cleansing Shampoo',
    stepLabel: '02 — LATHER',
    supportingLine: 'Happy little hair-wash days.',
    stageBg: 'bg-oat-tint',
    mascotImage: mascotShampoo,
    mascotWidth: 291,
    mascotHeight: 343,
    interactionType: 'shampoo',
    useSecondaryHover: false,
  },
  {
    slug: 'everyday-pumpkin-body-lotion',
    displayTitle: 'Body Lotion',
    stepLabel: '03 — MOISTURISE',
    supportingLine: 'A little extra softness.',
    stageBg: 'bg-peach-tint',
    mascotImage: mascotBodyLotion,
    mascotWidth: 281,
    mascotHeight: 310,
    interactionType: 'lotion',
    useSecondaryHover: true,
    secondaryWidth: 900,
    secondaryHeight: 1206,
    secondaryPosition: 'object-center',
  },
];

export default function CollectionSection() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const collectionItems = useMemo(() => {
    return COLLECTION_CONFIG.map((cfg) => {
      const product = productService.getProductBySlug(cfg.slug);
      return {
        ...cfg,
        product,
        secondaryImage: cfg.useSecondaryHover ? product?.images?.[1] || null : null,
      };
    }).filter((entry) => Boolean(entry.product));
  }, []);

  return (
    <section
      aria-labelledby="collection-section-heading"
      className="w-full bg-warm-cream pt-10 pb-3 sm:pt-14 sm:pb-5 lg:pt-16 lg:pb-6"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[13px] font-medium uppercase tracking-[1.5px] text-warm-cocoa/75">
            The PlumpKin Collection
          </p>
          <h2
            id="collection-section-heading"
            style={{ fontSize: 'clamp(1.875rem, 1.5rem + 1.2vw, 2.75rem)' }}
            className="mt-2.5 font-display font-semibold leading-[1.2] tracking-[-0.015em] text-warm-cocoa"
          >
            Little rituals. Lots of love.
          </h2>
          <p className="mt-3 font-sans text-[16px] sm:text-[18px] font-normal leading-relaxed text-warm-cocoa/85">
            Three little essentials for everyday care.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collectionItems.map((item) => (
            <CollectionProductCard
              key={item.product.id}
              config={item}
              product={item.product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-btn border border-warm-cocoa/35 bg-transparent px-6 py-3 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cocoa transition-colors duration-200 hover:bg-warm-cocoa hover:border-warm-cocoa hover:text-warm-cream"
          >
            <span>Explore Full Catalogue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
