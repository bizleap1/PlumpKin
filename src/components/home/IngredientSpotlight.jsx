import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import mascotBodyLotion from '../../assets/mascot/mascot-body-lotion.webp';
import mascotBodyWash from '../../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../../assets/mascot/mascot-shampoo.webp';

// Verified against PlumpKin product front labels (Body Wash, Cleansing Shampoo, Body Lotion)
const INGREDIENT_SLIDES = [
  {
    id: 'pumpkin-seed-oil',
    name: 'Pumpkin Seed Oil',
    description: 'Nature-inspired everyday care.',
    sectionBg: 'bg-peach-tint',
    mascot: mascotBodyLotion,
    mascotAlt: 'Original PlumpKin mascot smiling beside a golden botanical oil ribbon',
    mascotWidth: 281,
    mascotHeight: 310,
  },
  {
    id: 'ceramides',
    name: 'Ceramides',
    description: "Supports the skin's moisture barrier.",
    sectionBg: 'bg-oat-tint',
    mascot: mascotBodyLotion,
    mascotAlt: 'Original PlumpKin Body Lotion mascot wrapped in a soft bath towel surrounded by cream swirls',
    mascotWidth: 281,
    mascotHeight: 310,
  },
  {
    id: 'squalane',
    name: 'Squalane',
    description: 'A touch of softness.',
    sectionBg: 'bg-sky-mist',
    mascot: mascotBodyWash,
    mascotAlt: 'Original PlumpKin Body Wash mascot bathing in gentle translucent water reflections',
    mascotWidth: 276,
    mascotHeight: 344,
  },
  {
    id: 'quinoa-protein',
    name: 'Quinoa Protein',
    description: 'Hair-conditioning care.',
    sectionBg: 'bg-sage-mist',
    mascot: mascotShampoo,
    mascotAlt: 'Original PlumpKin Cleansing Shampoo mascot with airy foam and botanical quinoa blades',
    mascotWidth: 291,
    mascotHeight: 343,
  },
];

const FEATHER_MASK = {
  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
  maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
};

function SlideArtBackdrop({ slideId }) {
  if (slideId === 'pumpkin-seed-oil') {
    return (
      <svg
        viewBox="0 0 640 340"
        fill="none"
        style={FEATHER_MASK}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g className="plumpkin-ribbon-glide">
          <path
            d="M24 235C118 135 224 102 332 146C434 188 518 112 616 74"
            stroke="#F29F67"
            strokeOpacity="0.48"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M36 254C136 168 238 148 338 182C440 216 530 146 610 106"
            stroke="#E87A24"
            strokeOpacity="0.2"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M64 218C152 146 244 128 340 162C424 192 512 138 594 98"
            stroke="#FAF5EE"
            strokeOpacity="0.55"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (slideId === 'ceramides') {
    return (
      <svg
        viewBox="0 0 640 340"
        fill="none"
        style={FEATHER_MASK}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g className="plumpkin-swirl-flow origin-center">
          <path
            d="M44 212C122 108 242 94 344 146C442 196 520 132 594 176C632 198 614 268 524 274C412 282 326 226 218 246C124 264 26 246 44 212Z"
            fill="#FAF5EE"
            fillOpacity="0.82"
          />
          <path
            d="M84 186C174 116 292 126 382 178C466 226 536 196 588 152"
            stroke="#F2E6D5"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M114 246C204 202 292 222 390 250C474 274 548 246 592 214"
            stroke="#F29F67"
            strokeOpacity="0.22"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (slideId === 'squalane') {
    return (
      <svg
        viewBox="0 0 640 340"
        fill="none"
        style={FEATHER_MASK}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g className="plumpkin-fluid-wave origin-center">
          <path
            d="M72 228C144 148 258 144 352 184C446 224 532 180 594 128"
            stroke="#60C1E5"
            strokeOpacity="0.24"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M190 92C190 92 146 146 146 186C146 210 166 228 190 228C214 228 234 210 234 186C234 146 190 92 190 92Z"
            fill="#FAF5EE"
            fillOpacity="0.58"
            stroke="#60C1E5"
            strokeOpacity="0.35"
            strokeWidth="1.8"
          />
          <path
            d="M174 176C174 190 181 200 190 204"
            stroke="#FFFFFF"
            strokeOpacity="0.9"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M492 126C492 126 462 164 462 192C462 208 475 220 492 220C509 220 522 208 522 192C522 164 492 126 492 126Z"
            fill="#60C1E5"
            fillOpacity="0.16"
            stroke="#60C1E5"
            strokeOpacity="0.35"
            strokeWidth="1.6"
          />
          <path
            d="M96 266C198 232 308 256 416 242C498 232 558 206 600 184"
            stroke="#FAF5EE"
            strokeOpacity="0.72"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  // Quinoa Protein: illustrated swaying botanical grain silhouettes & soft foam waves
  return (
    <svg
      viewBox="0 0 640 340"
      fill="none"
      style={FEATHER_MASK}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <g className="plumpkin-grain-sway origin-bottom">
        <path
          d="M172 282C176 218 192 152 216 94"
          stroke="#4A3222"
          strokeOpacity="0.26"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="216" cy="92" rx="8" ry="12" transform="rotate(18 216 92)" fill="#8FA382" fillOpacity="0.34" />
        <ellipse cx="195" cy="126" rx="7.5" ry="11" transform="rotate(-14 195 126)" fill="#F29F67" fillOpacity="0.26" />
        <ellipse cx="218" cy="144" rx="7.5" ry="11" transform="rotate(26 218 144)" fill="#8FA382" fillOpacity="0.32" />
        <ellipse cx="182" cy="172" rx="7" ry="10.5" transform="rotate(-16 182 172)" fill="#8FA382" fillOpacity="0.28" />
        <ellipse cx="206" cy="188" rx="7" ry="10.5" transform="rotate(24 206 188)" fill="#F29F67" fillOpacity="0.24" />
      </g>

      <g className="plumpkin-fluid-wave origin-center">
        <path
          d="M64 268C118 228 192 224 252 252C312 222 396 220 456 248C516 226 574 238 612 268L612 316L64 316Z"
          fill="#FAF5EE"
          fillOpacity="0.72"
        />
        <path
          d="M92 246C166 212 244 218 320 240C406 266 492 244 568 212"
          stroke="#8FA382"
          strokeOpacity="0.28"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default function IngredientSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = INGREDIENT_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + INGREDIENT_SLIDES.length) % INGREDIENT_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % INGREDIENT_SLIDES.length);
  };

  return (
    <section
      aria-labelledby="ingredient-spotlight-heading"
      className={`w-full ${activeSlide.sectionBg} py-10 sm:py-12 lg:py-14 transition-colors duration-500 ease-out overflow-hidden`}
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
        {/* Asymmetrical 40% Left Editorial / 60% Right Mascot Campaign (Stacked Mascot First on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left 40% (order-2 mobile, order-1 md+) */}
          <div className="order-2 md:order-1 md:col-span-5 flex flex-col justify-center">
            <h2
              id="ingredient-spotlight-heading"
              style={{ fontSize: 'clamp(2.125rem, 2.2vw + 1.1rem, 3rem)' }}
              className="font-display font-semibold leading-[1.12] tracking-[-0.02em] text-warm-cocoa"
            >
              Rooted in goodness.
            </h2>

            {/* Stable-Height Animated Ingredient Copy */}
            <div className="mt-5 sm:mt-6 min-h-[92px] sm:min-h-[104px]" aria-live="polite">
              <div key={activeSlide.id} className="plumpkin-campaign-text">
                <h3 className="font-display text-[24px] sm:text-[28px] lg:text-[32px] font-medium leading-snug tracking-[-0.01em] text-warm-cocoa">
                  {activeSlide.name}
                </h3>
                <p className="mt-2 font-sans text-[16px] lg:text-[18px] font-normal leading-relaxed text-warm-cocoa/85">
                  {activeSlide.description}
                </p>
              </div>
            </div>

            {/* Minimal Previous / Next Arrows + Discreet Discover Ingredients Link */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous ingredient slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-warm-cocoa/20 text-warm-cocoa transition-colors duration-200 hover:border-warm-cocoa hover:bg-warm-cream/60 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-sans text-xs font-medium tracking-wider text-warm-cocoa/70 min-w-[42px] text-center">
                  0{activeIndex + 1} / 0{INGREDIENT_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next ingredient slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-warm-cocoa/20 text-warm-cocoa transition-colors duration-200 hover:border-warm-cocoa hover:bg-warm-cream/60 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <Link
                to="/ingredients"
                className="group inline-flex items-center gap-1.5 font-sans text-[14px] sm:text-[15px] font-semibold text-warm-cocoa underline decoration-warm-cocoa/35 underline-offset-4 transition-colors duration-200 hover:text-natural-green hover:decoration-natural-green"
              >
                <span>Discover Ingredients</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right 60%: Large Unframed Original Mascot + Ingredient-Specific SVG Layer (order-1 mobile) */}
          <div className="order-1 md:order-2 md:col-span-7">
            <div className="relative flex h-[230px] sm:h-[280px] md:h-[310px] lg:h-[330px] w-full items-center justify-center overflow-hidden">
              <div
                key={`art-${activeSlide.id}`}
                className="relative flex h-full w-full items-center justify-center plumpkin-campaign-mascot"
              >
                <SlideArtBackdrop slideId={activeSlide.id} />

                <img
                  src={activeSlide.mascot}
                  alt={activeSlide.mascotAlt}
                  width={activeSlide.mascotWidth}
                  height={activeSlide.mascotHeight}
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-[185px] sm:h-[225px] md:h-[250px] lg:h-[275px] w-auto object-contain select-none plumpkin-mascot-breathe"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Horizontal Ingredient Navigation */}
        <nav
          aria-label="Select featured ingredient"
          className="mt-6 sm:mt-8 pt-4 border-t border-warm-cocoa/12"
        >
          <ul className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-x-6 gap-y-2">
            {INGREDIENT_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={slide.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full sm:w-auto text-left sm:text-center py-2 font-sans text-[14px] sm:text-[15px] lg:text-[16px] transition-colors duration-200 border-b-2 cursor-pointer ${
                      isActive
                        ? 'font-semibold text-natural-green border-natural-green'
                        : 'font-medium text-warm-cocoa/75 border-transparent hover:text-warm-cocoa hover:border-soft-apricot'
                    }`}
                  >
                    {slide.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
