import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { contentService } from '../../services/productService';
import mascotBodyWash from '../../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../../assets/mascot/mascot-body-lotion.webp';

const GUIDE_CARD_META = {
  'gentle-everyday-routine': {
    title: 'Everyday skincare essentials',
    sceneKey: 'essentials',
  },
  'making-bath-time-enjoyable': {
    title: 'Making bath time joyful',
    sceneKey: 'bath',
  },
  'understanding-everyday-moisturising': {
    title: 'The importance of moisturising',
    sceneKey: 'moisturising',
  },
};

function EssentialsScene() {
  return (
    <div className="relative aspect-[10/9] w-full overflow-hidden rounded-[12px] border border-warm-cocoa/10 bg-sage-mist select-none">
      {/* Architectural nursery niche & stepped skincare shelf */}
      <svg
        viewBox="0 0 400 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
      >
        {/* Warm sunlit arched alcove */}
        <path
          d="M58 290 V156 C58 76, 122 28, 200 28 C278 28, 342 76, 342 156 V290 Z"
          fill="#FAF5EE"
        />
        <path
          d="M58 290 V156 C58 76, 122 28, 200 28 C278 28, 342 76, 342 156 V290"
          fill="none"
          stroke="#4A3222"
          strokeOpacity="0.08"
          strokeWidth="1.2"
        />

        {/* Delicate botanical leaf sprig beside the arch */}
        <g
          fill="none"
          stroke="#8FA382"
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.72"
          className="transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none"
        >
          <path d="M38 258 Q40 198 62 152" />
          <path d="M44 218 Q26 206 24 190" />
          <path d="M47 194 Q64 186 68 172" />
          <path d="M54 172 Q38 164 38 150" />
        </g>

        {/* Subtle elevated shelf pedestal on upper-left & mid-right */}
        <rect x="28" y="254" width="132" height="14" rx="7" fill="#F2E6D5" />
        <rect x="234" y="268" width="140" height="14" rx="7" fill="#FDECE0" />

        {/* Foreground warm oat vanity ledge */}
        <path
          d="M0 296 Q200 282 400 296 V360 H0 Z"
          fill="#F2E6D5"
        />
        <path
          d="M0 296 Q200 282 400 296"
          fill="none"
          stroke="#4A3222"
          strokeOpacity="0.1"
          strokeWidth="1.2"
        />
      </svg>

      {/* Back-Left Shelf Tier: Cleansing Shampoo Mascot */}
      <div className="absolute bottom-[29%] left-[5%] z-10 h-[42%] transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 h-2.5 w-[72%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[1.5px]"
        />
        <img
          src={mascotShampoo}
          alt="PlumpKin Cleansing Shampoo mascot on upper care shelf"
          width={291}
          height={343}
          loading="lazy"
          decoding="async"
          className="relative h-full w-auto object-contain"
        />
      </div>

      {/* Mid-Right Step: Body Wash Mascot */}
      <div className="absolute bottom-[25%] right-[5%] z-20 h-[45%] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-0.5 motion-reduce:transform-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 h-2.5 w-[74%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[1.5px]"
        />
        <img
          src={mascotBodyWash}
          alt="PlumpKin Body Wash mascot in bath foam"
          width={276}
          height={344}
          loading="lazy"
          decoding="async"
          className="relative h-full w-auto object-contain"
        />
      </div>

      {/* Foreground Center-Left: Body Lotion Mascot */}
      <div className="absolute bottom-[6%] left-[31%] z-30 h-[47%] transition-transform duration-300 ease-out group-hover:scale-[1.035] motion-reduce:transform-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/14 blur-[2px]"
        />
        <img
          src={mascotBodyLotion}
          alt="PlumpKin Body Lotion mascot wrapped in a soft bath towel"
          width={281}
          height={310}
          loading="lazy"
          decoding="async"
          className="relative h-full w-auto object-contain"
        />
      </div>
    </div>
  );
}

function BathTimeScene() {
  return (
    <div className="relative aspect-[10/9] w-full overflow-hidden rounded-[12px] border border-warm-cocoa/10 bg-sky-mist select-none">
      {/* Refined bath-time alcove, soft foam horizon & water ripples */}
      <svg
        viewBox="0 0 400 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
      >
        {/* Warm cream bath wall arch */}
        <path
          d="M44 276 V150 C44 68, 114 26, 200 26 C286 26, 356 68, 356 150 V276 Z"
          fill="#FAF5EE"
          opacity="0.72"
        />

        {/* Delicate rising bath bubbles */}
        <g
          className="transition-transform duration-300 ease-out group-hover:-translate-y-2 motion-reduce:transform-none"
          fill="#FAF5EE"
          stroke="#60C1E5"
          strokeWidth="1.4"
        >
          <circle cx="96" cy="108" r="8" opacity="0.75" />
          <circle cx="116" cy="84" r="5" opacity="0.65" />
          <circle cx="298" cy="96" r="9" opacity="0.75" />
          <circle cx="274" cy="70" r="5.5" opacity="0.6" />
        </g>

        {/* Soft creamy bath foam bank */}
        <path
          d="M0 282 Q44 264 90 278 Q138 260 186 276 Q236 258 288 276 Q344 262 400 280 V360 H0 Z"
          fill="#FAF5EE"
        />

        {/* Gentle pastel bath water & serene ripple lines */}
        <path
          d="M0 298 Q100 288 200 298 T400 298 V360 H0 Z"
          fill="#60C1E5"
          opacity="0.16"
        />
        <g
          fill="none"
          stroke="#60C1E5"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.48"
        >
          <path d="M54 318 Q112 312 168 318" />
          <path d="M214 328 Q278 322 342 328" />
          <path d="M116 338 Q166 334 212 338" />
        </g>
      </svg>

      {/* Midground Left: Cleansing Shampoo Mascot */}
      <div className="absolute bottom-[17%] left-[8%] z-10 h-[53%] transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[74%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
        />
        <img
          src={mascotShampoo}
          alt="PlumpKin Cleansing Shampoo mascot smiling with bubbly foam"
          width={291}
          height={343}
          loading="lazy"
          decoding="async"
          className="relative h-full w-auto object-contain"
        />
      </div>

      {/* Foreground Right: Body Wash Mascot */}
      <div className="absolute bottom-[8%] right-[8%] z-20 h-[61%] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.035] motion-reduce:transform-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 h-3.5 w-[78%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
        />
        <img
          src={mascotBodyWash}
          alt="PlumpKin Body Wash mascot splashing gently in the tub"
          width={276}
          height={344}
          loading="lazy"
          decoding="async"
          className="relative h-full w-auto object-contain"
        />
      </div>
    </div>
  );
}

function MoisturisingScene() {
  return (
    <div className="relative aspect-[10/9] w-full overflow-hidden rounded-[12px] border border-warm-cocoa/10 bg-peach-tint select-none">
      {/* Calm sunlit alcove & cream-inspired silk swirls */}
      <svg
        viewBox="0 0 400 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
      >
        {/* Warm sunlit arch glow */}
        <path
          d="M52 292 V154 C52 72, 118 26, 200 26 C282 26, 348 72, 348 154 V292 Z"
          fill="#FAF5EE"
          opacity="0.78"
        />

        {/* Flowing cream-inspired silk swirls framing the mascot */}
        <g className="transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transform-none">
          <path
            d="M-12 214 C56 172, 128 242, 208 192 C284 144, 344 166, 414 128 C414 158, 414 180, 414 202 C340 226, 278 206, 204 246 C126 288, 54 242, -12 262 Z"
            fill="#FAF5EE"
            opacity="0.78"
          />
          <path
            d="M16 146 C86 112, 146 154, 214 118 C278 84, 342 104, 396 80"
            fill="none"
            stroke="#F29F67"
            strokeOpacity="0.45"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M28 248 C96 226, 152 262, 224 236 C288 212, 344 230, 392 210"
            fill="none"
            stroke="#F29F67"
            strokeOpacity="0.32"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Soft oat linen wrap / cosy base */}
        <path
          d="M0 294 Q200 274 400 294 V360 H0 Z"
          fill="#F2E6D5"
        />
        <path
          d="M0 294 Q200 274 400 294"
          fill="none"
          stroke="#4A3222"
          strokeOpacity="0.09"
          strokeWidth="1.2"
        />
      </svg>

      {/* Main Focal Character: Body Lotion Mascot */}
      <div className="absolute bottom-[9%] left-1/2 z-20 h-[66%] -translate-x-1/2 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.035] motion-reduce:transform-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 h-3.5 w-[78%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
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
  );
}

function GuideScene({ sceneKey }) {
  if (sceneKey === 'bath') return <BathTimeScene />;
  if (sceneKey === 'moisturising') return <MoisturisingScene />;
  return <EssentialsScene />;
}

export default function SkincareGuide() {
  const articles = contentService.getArticles().slice(0, 3);

  return (
    <section
      aria-labelledby="skincare-guide-heading"
      className="w-full bg-oat-tint py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 sm:mb-10">
          <h2
            id="skincare-guide-heading"
            style={{ fontSize: 'clamp(1.875rem, 1.45rem + 1.45vw, 2.875rem)' }}
            className="font-display font-semibold leading-[1.15] tracking-[-0.015em] text-warm-cocoa"
          >
            Little habits. Lifelong care.
          </h2>

          <Link
            to="/skincare-guide"
            className="group/all inline-flex shrink-0 items-center gap-1.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cocoa transition-colors duration-200 hover:text-warm-pumpkin"
          >
            <span>All guides</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {articles.map((article, idx) => {
            const meta = GUIDE_CARD_META[article.id] || {
              title: article.title,
              sceneKey: idx === 1 ? 'bath' : idx === 2 ? 'moisturising' : 'essentials',
            };
            const articlePath = `/skincare-guide/${article.slug}`;

            return (
              <article key={article.id} className="h-full">
                <Link
                  to={articlePath}
                  className="group flex h-full flex-col rounded-[16px] border border-warm-cocoa/12 bg-warm-cream p-3 shadow-[0_8px_24px_-20px_rgba(74,50,34,0.22)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-warm-cocoa/22 hover:shadow-[0_18px_36px_-22px_rgba(74,50,34,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-4 motion-reduce:transform-none sm:p-3.5"
                >
                  <GuideScene sceneKey={meta.sceneKey} />

                  <div className="flex flex-col items-start px-1.5 pb-1 pt-3.5">
                    <h3
                      style={{ fontSize: 'clamp(1.25rem, 1.21rem + 0.14vw, 1.375rem)' }}
                      className="w-full font-display font-semibold leading-[1.4] tracking-[-0.01em] text-warm-cocoa md:min-h-[2.8em]"
                    >
                      {meta.title}
                    </h3>

                    <span className="relative mt-2 inline-block font-sans text-[15px] sm:text-[16px] font-medium leading-[1.4] text-warm-cocoa transition-colors duration-300 group-hover:text-warm-pumpkin after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-warm-pumpkin after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100 motion-reduce:after:transition-none">
                      Read More
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
