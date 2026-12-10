import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import mascotBodyWash from '../../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../../assets/mascot/mascot-body-lotion.webp';

export default function BrandPhilosophy() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brand-philosophy-heading"
      className="w-full overflow-x-clip bg-warm-cream py-12 sm:py-14 lg:py-12"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
        <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[470px] lg:grid-cols-[40%_60%] lg:gap-8">
          {/* Left 40%: Editorial Storytelling Copy & CTA */}
          <div
            className={`max-w-md transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.6px] text-warm-cocoa/75">
              THE PLUMPKIN FAMILY
            </p>

            <h2
              id="brand-philosophy-heading"
              style={{ fontSize: 'clamp(2rem, 1.5rem + 1.55vw, 2.875rem)' }}
              className="mt-3.5 font-display font-semibold leading-[1.14] tracking-[-0.015em] text-warm-cocoa"
            >
              <span className="block">Little characters.</span>
              <span className="block text-warm-pumpkin">Big-hearted care.</span>
            </h2>

            <p className="mt-4 font-sans text-[16px] sm:text-[18px] font-normal leading-[1.65] text-warm-cocoa/85">
              Inspired by childhood. Made with care.
            </p>

            <div className="mt-7">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 rounded-btn bg-warm-cocoa px-6 py-3.5 font-sans text-[15px] font-semibold text-warm-cream transition-colors duration-200 hover:bg-warm-pumpkin focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-2"
              >
                <span>Our Story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right 60%: Illustrated Animated World Featuring All Three Original Mascots */}
          <div className="relative mx-auto h-[330px] w-full max-w-[740px] select-none sm:h-[390px] lg:h-[430px]">
            {/* Soft Organic Storybook World Backdrop */}
            <svg
              viewBox="0 0 740 440"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              {/* Warm sunlit canopy & mist arches */}
              <path
                d="M72 252 C70 144, 174 70, 294 64 C416 58, 530 110, 624 198 C662 234, 680 286, 650 326 C606 382, 466 394, 344 390 C210 385, 74 352, 72 252 Z"
                fill="#F6EFE4"
              />
              <ellipse cx="458" cy="148" rx="168" ry="112" fill="#EBF5F7" opacity="0.88" />
              <ellipse cx="215" cy="186" rx="138" ry="96" fill="#FDECE0" opacity="0.72" />

              {/* Soft sage meadow hill on the lower horizon */}
              <path
                d="M28 362 C142 308, 286 300, 424 334 C548 364, 652 332, 718 358 C734 364, 728 408, 668 416 C512 436, 174 434, 46 408 C14 401, 4 373, 28 362 Z"
                fill="#EBF1E8"
              />

              {/* Foreground warm apricot-peach path */}
              <path
                d="M116 392 C238 354, 428 346, 636 376 C694 385, 716 414, 672 425 C558 442, 238 442, 128 424 C88 417, 90 400, 116 392 Z"
                fill="#FDECE0"
              />

              {/* Delicate botanical sprigs anchoring the hills */}
              <g opacity="0.7" fill="none" stroke="#8FA382" strokeWidth="1.8" strokeLinecap="round">
                <path d="M98 378 Q92 350 78 334" />
                <path d="M90 356 Q72 350 66 338" />
                <path d="M93 362 Q108 352 114 340" />

                <path d="M644 360 Q656 328 672 310" />
                <path d="M654 336 Q674 330 682 318" />
                <path d="M651 344 Q634 334 628 322" />
              </g>

              {/* Soft apricot warm glow accents */}
              <circle cx="578" cy="128" r="24" fill="#F29F67" opacity="0.18" />
              <circle cx="152" cy="122" r="14" fill="#F29F67" opacity="0.16" />

              {/* Gentle rising translucent bubbles around bath & shampoo mascots */}
              <g className="plumpkin-bubble-rise">
                <circle cx="176" cy="146" r="7" fill="#EBF5F7" stroke="#60C1E5" strokeWidth="1.3" opacity="0.78" />
                <circle cx="298" cy="78" r="5.5" fill="#FAF5EE" stroke="#60C1E5" strokeWidth="1.2" opacity="0.72" />
              </g>
              <g className="plumpkin-bubble-rise-delayed">
                <circle cx="116" cy="176" r="5" fill="#FAF5EE" stroke="#60C1E5" strokeWidth="1.2" opacity="0.75" />
                <circle cx="434" cy="96" r="7.5" fill="#EBF5F7" stroke="#60C1E5" strokeWidth="1.3" opacity="0.75" />
              </g>
            </svg>

            {/* Mascot 01 (Upper-Center Background Plane): Cleansing Shampoo */}
            <figure
              className={`group absolute left-[29%] top-[1%] z-10 sm:left-[34%] sm:top-[2%] transition-all duration-700 delay-100 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="relative plumpkin-family-drift-c">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3.5 w-[74%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
                />
                <img
                  src={mascotShampoo}
                  alt="PlumpKin Shampoo mascot giggling under warm shower bubbles"
                  width={291}
                  height={343}
                  loading="lazy"
                  decoding="async"
                  className="relative h-[142px] w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03] motion-reduce:transform-none sm:h-[182px] lg:h-[186px] xl:h-[214px]"
                />
              </div>
            </figure>

            {/* Mascot 02 (Lower-Left Midground Plane): Body Wash */}
            <figure
              className={`group absolute bottom-[7%] left-[0%] z-20 sm:bottom-[12%] sm:left-[2%] transition-all duration-700 delay-200 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="relative plumpkin-family-drift-b">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-1/2 h-4 w-[78%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
                />
                <img
                  src={mascotBodyWash}
                  alt="PlumpKin Body Wash mascot splashing playfully in a bubbly tub"
                  width={276}
                  height={344}
                  loading="lazy"
                  decoding="async"
                  className="relative h-[152px] w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03] motion-reduce:transform-none sm:h-[196px] lg:h-[202px] xl:h-[234px]"
                />
              </div>
            </figure>

            {/* Mascot 03 (Lower-Right Foreground Plane): Body Lotion */}
            <figure
              className={`group absolute bottom-[2%] right-[0%] z-30 sm:bottom-[4%] sm:right-[3%] transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="relative plumpkin-family-drift-a">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
                />
                <img
                  src={mascotBodyLotion}
                  alt="PlumpKin Body Lotion mascot wrapped in a soft towel waving hello"
                  width={281}
                  height={310}
                  loading="lazy"
                  decoding="async"
                  className="relative h-[164px] w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03] motion-reduce:transform-none sm:h-[212px] lg:h-[222px] xl:h-[252px]"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
