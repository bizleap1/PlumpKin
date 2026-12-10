import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, X } from 'lucide-react';
import Container from '../components/common/Container';
import mascotBodyWash from '../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../assets/mascot/mascot-body-lotion.webp';

const SIGNATURE_INGREDIENT = {
  id: 'pumpkin-seed-oil',
  name: 'Pumpkin Seed Oil',
  shortLine: 'Nourishing botanical oil in every Plumpkin bottle.',
  detail:
    'At the heart of our body wash, shampoo, and daily lotion, rich in nourishing fatty acids to help keep growing skin and hair soft and comfortable.',
  texture: 'oil',
  mascot: mascotBodyWash,
  mascotAlt: 'PlumpKin mascot beside golden pumpkin seed oil ribbon',
  mascotWidth: 276,
  mascotHeight: 344,
  tintClass: 'bg-peach-tint',
  products: [
    { label: 'Body Wash', to: '/product/cloud-soft-body-wash' },
    { label: 'Cleansing Shampoo', to: '/product/gentle-cleansing-shampoo' },
    { label: 'Body Lotion', to: '/product/everyday-pumpkin-body-lotion' },
  ],
};

const SECONDARY_INGREDIENTS = [
  {
    id: 'squalane',
    name: 'Squalane',
    shortLine: 'Plant-derived softness for gentle bath care.',
    detail:
      'Lightweight plant-derived hydration helper chosen to cleanse gently while leaving delicate skin supple and comfortable after warm baths.',
    texture: 'water',
    mascot: mascotBodyWash,
    mascotAlt: 'PlumpKin Body Wash mascot bathing in gentle suds',
    mascotWidth: 276,
    mascotHeight: 344,
    tintClass: 'bg-sky-mist',
    products: [{ label: 'Body Wash', to: '/product/cloud-soft-body-wash' }],
  },
  {
    id: 'ceramides',
    name: 'Ceramides',
    shortLine: "Supports the skin's natural moisture barrier.",
    detail:
      'Skin-cushioning lipids that support the natural moisture barrier and lock in lightweight, non-greasy softness after towel-dry.',
    texture: 'cream',
    mascot: mascotBodyLotion,
    mascotAlt: 'PlumpKin Body Lotion mascot wrapped in a soft cotton towel',
    mascotWidth: 281,
    mascotHeight: 310,
    tintClass: 'bg-peach-tint',
    products: [{ label: 'Body Lotion', to: '/product/everyday-pumpkin-body-lotion' }],
  },
  {
    id: 'rosemary-extract',
    name: 'Rosemary Extract',
    shortLine: 'Mild herbal care for fresh scalps.',
    detail:
      'Refreshing botanical extract paired with gentle plant cleansers to keep young scalps feeling calm, clean, and naturally fresh.',
    texture: 'foam',
    mascot: mascotShampoo,
    mascotAlt: 'PlumpKin Cleansing Shampoo mascot with soft foam',
    mascotWidth: 291,
    mascotHeight: 343,
    tintClass: 'bg-oat-tint',
    products: [{ label: 'Cleansing Shampoo', to: '/product/gentle-cleansing-shampoo' }],
  },
  {
    id: 'quinoa-protein',
    name: 'Quinoa Protein',
    shortLine: 'Strengthens fine hair and reduces breakage.',
    detail:
      'Gentle plant protein tailored to nourish fine strands, help reduce breakage, and leave hair soft and easy to comb after rinsing.',
    texture: 'foam',
    mascot: mascotShampoo,
    mascotAlt: 'PlumpKin Cleansing Shampoo mascot with soft foam',
    mascotWidth: 291,
    mascotHeight: 343,
    tintClass: 'bg-oat-tint',
    products: [{ label: 'Cleansing Shampoo', to: '/product/gentle-cleansing-shampoo' }],
  },
  {
    id: 'seabuckthorn-extract',
    name: 'Seabuckthorn Extract',
    shortLine: 'Gentle botanical nourishment for everyday comfort.',
    detail:
      'Warm botanical extract selected to bring lightweight daily nourishment and calm comfort during post-bath moisturising.',
    texture: 'cream',
    mascot: mascotBodyLotion,
    mascotAlt: 'PlumpKin Body Lotion mascot wrapped in a soft cotton towel',
    mascotWidth: 281,
    mascotHeight: 310,
    tintClass: 'bg-peach-tint',
    products: [{ label: 'Body Lotion', to: '/product/everyday-pumpkin-body-lotion' }],
  },
  {
    id: 'pro-vitamin-b5',
    name: 'Pro-vitamin B5',
    shortLine: 'Cushions delicate skin during warm splashes.',
    detail:
      'Soothing conditioning vitamin chosen to support comfortable skin hydration throughout everyday bath rituals.',
    texture: 'water',
    mascot: mascotBodyWash,
    mascotAlt: 'PlumpKin Body Wash mascot bathing in gentle suds',
    mascotWidth: 276,
    mascotHeight: 344,
    tintClass: 'bg-sky-mist',
    products: [{ label: 'Body Wash', to: '/product/cloud-soft-body-wash' }],
  },
];

const ALL_INGREDIENTS = [SIGNATURE_INGREDIENT, ...SECONDARY_INGREDIENTS];

function IngredientTextureSvg({ texture }) {
  if (texture === 'water') {
    return (
      <svg
        viewBox="0 0 220 180"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="pk-ing-water-ripple" fill="none" stroke="#60C1E5" strokeLinecap="round">
          <path d="M22 142 Q76 132 134 142 T198 138" strokeWidth="1.8" strokeOpacity="0.6" />
          <path d="M40 156 Q96 148 164 156" strokeWidth="1.4" strokeOpacity="0.42" />
        </g>
        <path
          d="M12 136 Q42 122 76 134 Q112 118 148 132 Q182 122 208 136 V180 H12 Z"
          fill="#FAF5EE"
          opacity="0.72"
        />
      </svg>
    );
  }

  if (texture === 'foam') {
    return (
      <svg
        viewBox="0 0 220 180"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="pk-ing-swirl">
          <path
            d="M14 134 Q46 110 82 126 Q116 106 154 124 Q188 112 208 132 V180 H14 Z"
            fill="#FAF5EE"
            opacity="0.86"
          />
          <path
            d="M36 44 C78 28, 128 46, 178 30"
            fill="none"
            stroke="#8FA382"
            strokeOpacity="0.32"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (texture === 'cream') {
    return (
      <svg
        viewBox="0 0 220 180"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="pk-ing-swirl">
          <path
            d="M0 112 C48 86, 102 126, 162 96 C188 84, 206 90, 220 84 V134 C172 150, 104 128, 0 154 Z"
            fill="#FAF5EE"
            opacity="0.85"
          />
          <path
            d="M16 102 C64 80, 118 114, 186 86"
            fill="none"
            stroke="#F29F67"
            strokeOpacity="0.42"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 180"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g className="pk-ing-ribbon">
        <path
          d="M0 108 C52 72, 114 114, 174 80 C196 68, 210 72, 220 66 V98 C176 116, 112 94, 0 134 Z"
          fill="#F29F67"
          opacity="0.24"
        />
        <path
          d="M12 118 C64 86, 120 118, 198 78"
          fill="none"
          stroke="#E87A24"
          strokeOpacity="0.36"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
      <g className="pk-ing-seed-drift">
        <g transform="translate(46 58) rotate(-18)">
          <path
            d="M0 -8 C4.5 -3, 5 4.5, 0 8 C-5 4.5, -4.5 -3, 0 -8 Z"
            fill="#F29F67"
            stroke="#4A3222"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        </g>
        <g transform="translate(174 44) rotate(22)">
          <path
            d="M0 -7.5 C4 -2.5, 4.5 4, 0 7.5 C-4.5 4, -4 -2.5, 0 -7.5 Z"
            fill="#8FA382"
            fillOpacity="0.82"
            stroke="#4A3222"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </g>
      </g>
    </svg>
  );
}

export default function IngredientsPage() {
  const [selectedId, setSelectedId] = useState(null);
  const [listingInView, setListingInView] = useState(false);
  const listingRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const el = listingRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setListingInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setListingInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const selectedIngredient = ALL_INGREDIENTS.find((item) => item.id === selectedId) || null;

  const handleSelectIngredient = (id) => {
    const nextId = selectedId === id ? null : id;
    setSelectedId(nextId);

    if (nextId && typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.setTimeout(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        drawerRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }, 60);
    }
  };
  const handleScrollToListing = () => {
    const target = document.getElementById('ingredient-listing');
    if (!target) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="bg-warm-cream">
      {/* Page-scoped coordinated campaign keyframes */}
      <style>{`
        @keyframes pk-ing-enter-up {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes pk-ing-ribbon {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(10px, -5px, 0);
          }
        }
        @keyframes pk-ing-seed-drift {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(4px, -7px, 0) rotate(6deg);
          }
        }
        @keyframes pk-ing-swirl {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-6px, -4px, 0) scale(1.02);
          }
        }
        @keyframes pk-ing-water-ripple {
          0%, 100% {
            transform: translate3d(0, 0, 0) scaleX(1);
            opacity: 0.55;
          }
          50% {
            transform: translate3d(6px, 0, 0) scaleX(1.04);
            opacity: 0.85;
          }
        }
        .pk-ing-enter-1 {
          animation: pk-ing-enter-up 620ms cubic-bezier(0.22, 1, 0.36, 1) 90ms both;
        }
        .pk-ing-enter-2 {
          animation: pk-ing-enter-up 640ms cubic-bezier(0.22, 1, 0.36, 1) 210ms both;
        }
        .pk-ing-enter-3 {
          animation: pk-ing-enter-up 660ms cubic-bezier(0.22, 1, 0.36, 1) 330ms both;
        }
        .pk-ing-ribbon {
          animation: pk-ing-ribbon 8.5s ease-in-out infinite;
        }
        .pk-ing-seed-drift {
          animation: pk-ing-seed-drift 6.2s ease-in-out infinite;
        }
        .pk-ing-swirl {
          animation: pk-ing-swirl 7.4s ease-in-out infinite;
        }
        .pk-ing-water-ripple {
          animation: pk-ing-water-ripple 5.4s ease-in-out infinite;
        }
        @keyframes pk-ing-drawer-in {
          from {
            opacity: 0;
            transform: translate3d(0, 8px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .pk-ing-drawer-in {
          animation: pk-ing-drawer-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .pk-ing-enter-1,
          .pk-ing-enter-2,
          .pk-ing-enter-3,
          .pk-ing-ribbon,
          .pk-ing-seed-drift,
          .pk-ing-swirl,
          .pk-ing-water-ripple,
          .pk-ing-drawer-in {
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. Ingredients Hero Section */}
      <section
        aria-labelledby="ingredients-hero-heading"
        className="flex items-center overflow-x-clip border-b border-muted-sage/25 bg-sage-mist py-10 sm:py-12 lg:min-h-[465px] lg:py-8"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[44%_56%] lg:gap-6">
            {/* Left Editorial Content */}
            <div className="pk-ing-enter-1 max-w-xl">
              <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.8px] text-natural-green">
                OUR INGREDIENTS
              </p>

              <h1
                id="ingredients-hero-heading"
                style={{ fontSize: 'clamp(2.5rem, 2.05rem + 1.55vw, 3.625rem)' }}
                className="mt-3.5 font-display font-semibold leading-[1.1] tracking-[-0.02em] text-warm-cocoa"
              >
                <span className="block">Rooted in nature.</span>
                <span className="block text-natural-green">Chosen with care.</span>
              </h1>

              <p className="mt-4 font-sans text-[17px] sm:text-[18px] font-normal leading-[1.6] text-warm-cocoa">
                Thoughtful ingredients for growing years.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={handleScrollToListing}
                  className="group inline-flex items-center gap-2.5 rounded-btn bg-warm-cocoa px-6 py-3.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream transition-colors duration-200 hover:bg-natural-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-2"
                >
                  <span>Discover the Goodness</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Right: Coordinated Three-Mascot & Ingredient Illustration Composition */}
            <div className="relative mx-auto h-[310px] w-full max-w-[660px] select-none sm:h-[370px] lg:h-[415px]">
              <svg
                viewBox="0 0 660 420"
                preserveAspectRatio="xMidYMax slice"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                {/* Soft layered cream & peach-tint editorial atmosphere */}
                <path
                  d="M72 344 C64 218, 152 106, 304 94 C446 82, 578 158, 594 278 C606 352, 488 386, 324 388 C174 390, 78 378, 72 344 Z"
                  fill="#FAF5EE"
                  opacity="0.88"
                />
                <ellipse cx="472" cy="272" rx="146" ry="104" fill="#FDECE0" opacity="0.72" />
                <ellipse cx="182" cy="284" rx="134" ry="88" fill="#EBF5F7" opacity="0.78" />

                {/* Golden Pumpkin Seed Oil Ribbon flowing gracefully behind characters */}
                <g className="pk-ing-ribbon">
                  <path
                    d="M24 226 C122 152, 236 220, 356 164 C470 110, 558 142, 636 106 C642 130, 642 150, 634 166 C548 194, 464 162, 348 214 C232 266, 118 214, 24 268 Z"
                    fill="#F29F67"
                    opacity="0.22"
                  />
                  <path
                    d="M36 244 C138 178, 244 234, 360 184 C472 136, 560 162, 630 128"
                    fill="none"
                    stroke="#E87A24"
                    strokeOpacity="0.34"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Illustrated Pumpkin Seeds nestled along the oil ribbon */}
                <g className="pk-ing-seed-drift">
                  <g transform="translate(154 152) rotate(-22)">
                    <path
                      d="M0 -11 C6 -4, 7 6, 0 11 C-7 6, -6 -4, 0 -11 Z"
                      fill="#F29F67"
                      stroke="#4A3222"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <path d="M0 -6 V6" stroke="#FAF5EE" strokeOpacity="0.75" strokeWidth="1" strokeLinecap="round" />
                  </g>
                  <g transform="translate(492 126) rotate(26)">
                    <path
                      d="M0 -10 C5.5 -3.5, 6.5 5.5, 0 10 C-6.5 5.5, -5.5 -3.5, 0 -10 Z"
                      fill="#E87A24"
                      fillOpacity="0.75"
                      stroke="#4A3222"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    <path d="M0 -5 V5" stroke="#FAF5EE" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" />
                  </g>
                  <g transform="translate(546 184) rotate(12)">
                    <path
                      d="M0 -9 C5 -3, 6 5, 0 9 C-6 5, -5 -3, 0 -9 Z"
                      fill="#8FA382"
                      fillOpacity="0.72"
                      stroke="#4A3222"
                      strokeOpacity="0.35"
                      strokeWidth="1.1"
                    />
                  </g>
                </g>

                {/* Creamy Lotion Swirls near Body Lotion Mascot (Lower Right) */}
                <g className="pk-ing-swirl">
                  <path
                    d="M368 352 C432 316, 494 342, 566 306 C598 290, 622 296, 642 288 C646 312, 642 332, 632 346 C572 372, 488 358, 396 382 Z"
                    fill="#FAF5EE"
                    opacity="0.88"
                  />
                  <path
                    d="M388 340 C446 314, 504 334, 578 302"
                    fill="none"
                    stroke="#F29F67"
                    strokeOpacity="0.48"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Delicate Water Ripples & Soft Foam Effects near Bath & Shampoo Mascots (Left / Upper Center) */}
                <g className="pk-ing-water-ripple" fill="none" stroke="#60C1E5" strokeLinecap="round">
                  <path d="M44 374 Q112 366 184 374" strokeWidth="2" strokeOpacity="0.58" />
                  <path d="M72 388 Q138 382 208 388" strokeWidth="1.6" strokeOpacity="0.42" />
                  <path d="M242 222 Q284 214 332 222" strokeWidth="1.5" strokeOpacity="0.45" />
                </g>

                {/* Subtle bath foam scallops at the Shampoo & Body Wash bases */}
                <path
                  d="M28 362 Q58 346 92 358 Q128 342 164 358 Q198 346 226 364 Z"
                  fill="#FAF5EE"
                  opacity="0.9"
                />
              </svg>

              {/* Shampoo Mascot (Upper-Center Background Plane) */}
              <div className="pk-ing-enter-1 absolute left-[31%] top-[4%] z-10 h-[136px] sm:left-[34%] sm:top-[4%] sm:h-[168px] lg:h-[172px] xl:h-[192px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3.5 w-[74%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
                />
                <img
                  src={mascotShampoo}
                  alt="PlumpKin Cleansing Shampoo mascot with soft foam bubbles"
                  width={291}
                  height={343}
                  decoding="async"
                  className="relative h-full w-auto object-contain"
                />
              </div>

              {/* Body Wash Mascot (Lower-Left Midground Plane) */}
              <div className="pk-ing-enter-2 absolute bottom-[8%] left-[2%] z-20 h-[150px] sm:bottom-[10%] sm:left-[4%] sm:h-[182px] lg:h-[188px] xl:h-[212px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3.5 w-[78%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
                />
                <img
                  src={mascotBodyWash}
                  alt="PlumpKin Body Wash mascot bathing in gentle suds"
                  width={276}
                  height={344}
                  decoding="async"
                  className="relative h-full w-auto object-contain"
                />
              </div>

              {/* Body Lotion Mascot (Lower-Right Foreground Plane) */}
              <div className="pk-ing-enter-3 absolute bottom-[3%] right-[2%] z-30 h-[160px] sm:bottom-[4%] sm:right-[4%] sm:h-[194px] lg:h-[202px] xl:h-[226px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
                />
                <img
                  src={mascotBodyLotion}
                  alt="PlumpKin Body Lotion mascot wrapped in a soft cotton towel"
                  width={281}
                  height={310}
                  decoding="async"
                  className="relative h-full w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Asymmetrical Editorial Ingredient Showcase */}
      <section
        id="ingredient-listing"
        ref={listingRef}
        aria-labelledby="ingredient-showcase-heading"
        className="bg-warm-cream py-12 sm:py-16"
      >
        <Container>
          <div className="max-w-xl">
            <h2
              id="ingredient-showcase-heading"
              style={{ fontSize: 'clamp(2rem, 1.85rem + 0.5vw, 2.5rem)' }}
              className="font-display font-semibold leading-[1.18] tracking-[-0.015em] text-warm-cocoa"
            >
              Goodness, thoughtfully chosen.
            </h2>
            <p className="mt-2 font-sans text-[15px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/80">
              What&apos;s inside matters.
            </p>
          </div>

          {/* Asymmetrical Editorial Layout: Signature Hero (Left 5 Cols) + Compact 6-Ingredient Index (Right 7 Cols) */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
            {/* Signature Botanical Highlight: Pumpkin Seed Oil */}
            <article
              className={`flex flex-col justify-between rounded-[12px] border transition-all duration-500 ease-out motion-reduce:transform-none motion-reduce:transition-none lg:col-span-5 ${
                selectedId === SIGNATURE_INGREDIENT.id
                  ? 'border-warm-pumpkin bg-oat-tint'
                  : 'border-warm-cocoa/12 bg-oat-tint'
              } ${listingInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
            >
              {/* Custom Illustrated Visual with Original Mascot, Golden Oil Ribbon & Pumpkin Seeds */}
              <div className="relative h-[185px] w-full overflow-hidden rounded-t-[11px] border-b border-warm-cocoa/10 bg-peach-tint/65 select-none sm:h-[205px]">
                <svg
                  viewBox="0 0 420 210"
                  preserveAspectRatio="xMidYMax slice"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M0 132 C86 86, 178 144, 286 98 C344 74, 386 84, 420 72 V120 C350 144, 240 120, 0 166 Z"
                    fill="#F29F67"
                    opacity="0.22"
                    className="pk-ing-ribbon"
                  />
                  <path
                    d="M12 146 C96 104, 184 150, 294 106 C348 84, 388 94, 416 82"
                    fill="none"
                    stroke="#E87A24"
                    strokeOpacity="0.34"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="pk-ing-ribbon"
                  />
                  <g className="pk-ing-seed-drift">
                    <g transform="translate(88 74) rotate(-20)">
                      <path
                        d="M0 -9 C5 -3, 6 5, 0 9 C-6 5, -5 -3, 0 -9 Z"
                        fill="#F29F67"
                        stroke="#4A3222"
                        strokeOpacity="0.4"
                        strokeWidth="1.1"
                      />
                    </g>
                    <g transform="translate(142 108) rotate(16)">
                      <path
                        d="M0 -8 C4.5 -2.5, 5 4.5, 0 8 C-5 4.5, -4.5 -2.5, 0 -8 Z"
                        fill="#8FA382"
                        fillOpacity="0.82"
                        stroke="#4A3222"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                    </g>
                    <g transform="translate(348 64) rotate(28)">
                      <path
                        d="M0 -8.5 C4.5 -3, 5 4.5, 0 8.5 C-5 4.5, -4.5 -3, 0 -8.5 Z"
                        fill="#E87A24"
                        fillOpacity="0.72"
                        stroke="#4A3222"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                    </g>
                  </g>
                </svg>

                <div className="absolute bottom-[8%] right-[10%] z-10 h-[78%]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
                  />
                  <img
                    src={SIGNATURE_INGREDIENT.mascot}
                    alt={SIGNATURE_INGREDIENT.mascotAlt}
                    width={SIGNATURE_INGREDIENT.mascotWidth}
                    height={SIGNATURE_INGREDIENT.mascotHeight}
                    loading="lazy"
                    decoding="async"
                    className="relative h-full w-auto object-contain"
                  />
                </div>
              </div>

              {/* Minimal Signature Copy */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-warm-cocoa">
                    {SIGNATURE_INGREDIENT.name}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/80">
                    {SIGNATURE_INGREDIENT.shortLine}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    aria-expanded={selectedId === SIGNATURE_INGREDIENT.id}
                    aria-controls="ingredient-detail-drawer"
                    onClick={() => handleSelectIngredient(SIGNATURE_INGREDIENT.id)}
                    className={`inline-flex items-center gap-1.5 font-sans text-[14px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-2 ${
                      selectedId === SIGNATURE_INGREDIENT.id
                        ? 'text-warm-pumpkin'
                        : 'text-warm-cocoa hover:text-warm-pumpkin'
                    }`}
                  >
                    <span>
                      {selectedId === SIGNATURE_INGREDIENT.id ? 'Hide details' : 'Discover More'}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        selectedId === SIGNATURE_INGREDIENT.id ? 'rotate-90' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>

            {/* Compact Two-Column Editorial Index for Remaining 6 Ingredients */}
            <div
              className={`grid grid-cols-1 border-t border-warm-cocoa/14 transition-all duration-700 delay-100 ease-out motion-reduce:transform-none motion-reduce:transition-none sm:grid-cols-2 lg:col-span-7 ${
                listingInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              {SECONDARY_INGREDIENTS.map((item, idx) => {
                const isSelected = selectedId === item.id;
                const isRightColDesktop = idx % 2 === 1;

                return (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between border-b border-warm-cocoa/14 px-4 py-5 transition-colors duration-200 sm:px-5 ${
                      isRightColDesktop ? 'sm:border-l sm:border-warm-cocoa/14' : ''
                    } ${isSelected ? 'bg-oat-tint' : 'bg-warm-cream hover:bg-oat-tint/45'}`}
                  >
                    <div>
                      <h3 className="font-display text-[20px] xl:text-[21px] font-semibold leading-[1.3] text-warm-cocoa">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 font-sans text-[14px] sm:text-[15px] font-normal leading-[1.5] text-warm-cocoa/80">
                        {item.shortLine}
                      </p>
                    </div>

                    <div className="mt-3.5">
                      <button
                        type="button"
                        aria-expanded={isSelected}
                        aria-controls="ingredient-detail-drawer"
                        onClick={() => handleSelectIngredient(item.id)}
                        className={`inline-flex items-center gap-1.5 font-sans text-[14px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-2 ${
                          isSelected
                            ? 'text-warm-pumpkin'
                            : 'text-warm-cocoa hover:text-warm-pumpkin'
                        }`}
                      >
                        <span>{isSelected ? 'Hide details' : 'Discover More'}</span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isSelected ? 'rotate-90' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Interactive Compact Detail Drawer (Revealed Only When an Ingredient Is Selected) */}
          <div id="ingredient-detail-drawer" ref={drawerRef} aria-live="polite">
            {selectedIngredient && (
              <div
                key={selectedIngredient.id}
                className="pk-ing-drawer-in mt-6 rounded-[12px] border border-warm-cocoa/15 bg-oat-tint p-5 sm:p-6"
              >
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                  {/* Corresponding Original Mascot & Ingredient Texture */}
                  <div className="md:col-span-4">
                    <div
                      className={`relative h-[150px] w-full overflow-hidden rounded-[8px] border border-warm-cocoa/10 ${selectedIngredient.tintClass} select-none sm:h-[168px]`}
                    >
                      <IngredientTextureSvg texture={selectedIngredient.texture} />
                      <div className="absolute bottom-[7%] left-1/2 z-10 h-[78%] -translate-x-1/2">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
                        />
                        <img
                          src={selectedIngredient.mascot}
                          alt={selectedIngredient.mascotAlt}
                          width={selectedIngredient.mascotWidth}
                          height={selectedIngredient.mascotHeight}
                          decoding="async"
                          className="relative h-full w-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Verified Details & Direct Product Links */}
                  <div className="md:col-span-8">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[20px] sm:text-[22px] font-semibold text-warm-cocoa">
                        {selectedIngredient.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        aria-label={`Close ${selectedIngredient.name} details`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] text-warm-cocoa/70 transition-colors hover:bg-warm-cream hover:text-warm-cocoa"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-2 font-sans text-[14px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/85">
                      {selectedIngredient.detail}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-warm-cocoa/12 pt-3.5">
                      <span className="font-sans text-[13px] font-medium text-warm-cocoa/70">
                        Found in:
                      </span>
                      {selectedIngredient.products.map((prod) => (
                        <Link
                          key={prod.label}
                          to={prod.to}
                          className="group inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-warm-cocoa underline underline-offset-4 transition-colors hover:text-warm-pumpkin"
                        >
                          <span>{prod.label}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 3. Supporting Editorial Brand Band */}
      <section className="border-t border-soft-apricot/30 bg-peach-tint py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex justify-center md:col-span-4 md:justify-start">
              <div className="relative flex h-48 w-48 items-center justify-center sm:h-52 sm:w-52">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 h-4 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
                />
                <img
                  src={mascotBodyLotion}
                  alt="PlumpKin Body Lotion mascot wrapped in a soft cotton towel"
                  width={281}
                  height={310}
                  loading="lazy"
                  decoding="async"
                  className="relative h-full w-auto object-contain"
                />
              </div>
            </div>

            <div className="md:col-span-8 max-w-2xl">
              <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.6px] text-natural-green">
                EVERYDAY CARE FOR AGES 3–12 YEARS
              </p>
              <h2
                style={{ fontSize: 'clamp(1.625rem, 1.35rem + 0.9vw, 2.25rem)' }}
                className="mt-2 font-display font-semibold leading-[1.2] text-warm-cocoa"
              >
                Kind formulas made for calm moments.
              </h2>
              <p className="mt-3 font-sans text-[17px] sm:text-[18px] font-normal leading-relaxed text-warm-cocoa/85">
                Explore our three everyday bath, hair, and moisturising essentials crafted for growing skin.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-btn bg-warm-cocoa px-6 py-3.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream transition-colors duration-200 hover:bg-natural-green"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/skincare-guide"
                  className="inline-flex items-center gap-2 rounded-btn border border-warm-cocoa px-6 py-3.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cocoa transition-colors duration-200 hover:bg-warm-cream"
                >
                  <span>Read Skincare Guide</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
