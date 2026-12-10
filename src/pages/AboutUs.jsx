import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import packBodyWash from '../assets/products/pack-body-wash.webp';
import packBodyLotion from '../assets/products/pack-body-lotion.webp';
import packCleansingShampoo from '../assets/products/pack-cleansing-shampoo.webp';
import mascotBodyWash from '../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../assets/mascot/mascot-body-lotion.webp';

export default function AboutUs() {
  return (
    <div className="bg-warm-cream">
      {/* Page-scoped coordinated animations for the mascot buddy scene */}
      <style>{`
        @keyframes pk-about-bubble {
          0%, 100% {
            transform: translate3d(0, 4px, 0);
            opacity: 0.55;
          }
          50% {
            transform: translate3d(2px, -9px, 0);
            opacity: 0.9;
          }
        }
        @keyframes pk-about-foam {
          0%, 100% {
            transform: translate3d(0, 0, 0) scaleX(1);
          }
          50% {
            transform: translate3d(5px, -3px, 0) scaleX(1.02);
          }
        }
        @keyframes pk-about-cream {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-6px, -4px, 0);
          }
        }
        .pk-about-bubble {
          animation: pk-about-bubble 4.6s ease-in-out infinite;
        }
        .pk-about-bubble-delay {
          animation: pk-about-bubble 5.4s ease-in-out 1.4s infinite;
        }
        .pk-about-foam {
          animation: pk-about-foam 6.8s ease-in-out infinite;
        }
        .pk-about-cream {
          animation: pk-about-cream 7.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pk-about-bubble,
          .pk-about-bubble-delay,
          .pk-about-foam,
          .pk-about-cream {
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. Upper About PlumpKin Section with Unobstructed Product Label Lineup */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.6px] text-natural-green">
                About PlumpKin
              </p>
              <h1
                style={{ fontSize: 'clamp(2rem, 1.5rem + 1.5vw, 3rem)' }}
                className="font-display font-semibold leading-[1.15] tracking-[-0.015em] text-warm-cocoa"
              >
                Warmth, nature, and quiet everyday care.
              </h1>
              <p className="font-sans text-[16px] sm:text-[18px] font-normal leading-relaxed text-warm-cocoa/85">
                PlumpKin was imagined around the tender routines that shape childhood—the warm
                towel after an evening bath, gentle cleansing without fuss, and the quiet trust
                between parent and child.
              </p>
              <p className="font-sans text-[15px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/80">
                Thoughtful ingredients and playful warmth come together so everyday care feels
                comforting on the shelf and gentle in your hands.
              </p>
              <div className="pt-2">
                <Button to="/shop" variant="primary">
                  Explore Our Collection
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] border border-warm-cocoa/12 bg-oat-tint select-none">
                {/* Architectural shelf ledge anchoring all three real PlumpKin packs */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[25%] border-t border-warm-cocoa/8 bg-oat-foam/70"
                />

                {/* Left: Body Wash Label (100% readable title & mascot) */}
                <Link
                  to="/product/cloud-soft-body-wash"
                  aria-label="Explore PlumpKin Body Wash"
                  className="group absolute bottom-[19%] left-[3%] z-10 w-[30%] transition-transform duration-300 ease-out hover:-translate-y-1.5 motion-reduce:transform-none"
                >
                  <img
                    src={packBodyWash}
                    alt="PlumpKin Body Wash 300 ml product label featuring bath mascot and pumpkin seed oil, squalane, and pro-vitamin B5"
                    width={720}
                    height={802}
                    decoding="async"
                    className="h-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(74,50,34,0.10)]"
                  />
                </Link>

                {/* Foreground Center: Body Lotion Label (100% unobstructed) */}
                <Link
                  to="/product/everyday-pumpkin-body-lotion"
                  aria-label="Explore PlumpKin Body Lotion"
                  className="group absolute bottom-[8%] left-1/2 z-20 w-[32%] -translate-x-1/2 transition-transform duration-300 ease-out hover:-translate-y-1.5 motion-reduce:transform-none"
                >
                  <img
                    src={packBodyLotion}
                    alt="PlumpKin Body Lotion 300 ml product label featuring towel mascot and pumpkin seed oil, seabuckthorn extract, and ceramides"
                    width={720}
                    height={815}
                    decoding="async"
                    className="h-auto w-full object-contain drop-shadow-[0_16px_24px_rgba(74,50,34,0.13)]"
                  />
                </Link>

                {/* Right: Cleansing Shampoo Label (100% readable title & mascot) */}
                <Link
                  to="/product/gentle-cleansing-shampoo"
                  aria-label="Explore PlumpKin Cleansing Shampoo"
                  className="group absolute bottom-[19%] right-[3%] z-10 w-[30%] transition-transform duration-300 ease-out hover:-translate-y-1.5 motion-reduce:transform-none"
                >
                  <img
                    src={packCleansingShampoo}
                    alt="PlumpKin Cleansing Shampoo 300 ml product label featuring shower mascot and pumpkin seed oil, rosemary extract, and quinoa protein"
                    width={720}
                    height={815}
                    decoding="async"
                    className="h-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(74,50,34,0.10)]"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Meet Your Little Skincare Buddies — Connected Illustrated Mascot Scene */}
      <section className="border-t border-soft-apricot/30 bg-peach-tint py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Connected Three-Mascot Illustrated World */}
            <div className="lg:col-span-7">
              <div className="relative h-[280px] w-full overflow-hidden rounded-[16px] border border-warm-cocoa/12 bg-warm-cream select-none sm:h-[345px] lg:h-[380px]">
                <svg
                  viewBox="0 0 640 380"
                  preserveAspectRatio="xMidYMax slice"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {/* Soft sky-mist alcove behind Body Wash & Shampoo */}
                  <path
                    d="M36 284 C34 152, 134 64, 272 56 C394 49, 492 104, 520 220 C532 268, 492 316, 408 322 L56 322 C40 318, 36 302, 36 284 Z"
                    fill="#EBF5F7"
                    opacity="0.82"
                  />

                  {/* Soft foamy cloud curve behind Shampoo mascot */}
                  <g className="pk-about-foam">
                    <path
                      d="M174 198 Q214 176 254 194 Q296 170 338 190 Q374 174 406 196 V236 H174 Z"
                      fill="#FAF5EE"
                      opacity="0.92"
                    />
                  </g>

                  {/* Delicate creamy swirls behind Body Lotion mascot (Lower Right) */}
                  <g className="pk-about-cream">
                    <path
                      d="M352 292 C416 252, 488 282, 566 244 C598 228, 622 234, 642 224 V288 C584 316, 486 298, 376 326 Z"
                      fill="#FDECE0"
                      opacity="0.88"
                    />
                    <path
                      d="M382 282 C442 254, 504 276, 584 242"
                      fill="none"
                      stroke="#F29F67"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Ground oat horizon supporting the characters */}
                  <path d="M0 314 Q320 294 640 314 V380 H0 Z" fill="#F6EFE4" />
                  <path
                    d="M0 314 Q320 294 640 314"
                    fill="none"
                    stroke="#4A3222"
                    strokeOpacity="0.09"
                    strokeWidth="1.2"
                  />

                  {/* Gentle water ripples & rising bath bubbles near Body Wash mascot (Lower Left) */}
                  <g fill="none" stroke="#60C1E5" strokeLinecap="round" opacity="0.62">
                    <path d="M26 338 Q88 331 154 338" strokeWidth="1.8" />
                    <path d="M52 351 Q110 346 168 351" strokeWidth="1.4" opacity="0.7" />
                  </g>
                  <g className="pk-about-bubble" fill="#FAF5EE" stroke="#60C1E5" strokeWidth="1.3">
                    <circle cx="48" cy="144" r="7" />
                    <circle cx="158" cy="116" r="5" />
                  </g>
                  <g className="pk-about-bubble-delay" fill="#FAF5EE" stroke="#60C1E5" strokeWidth="1.3">
                    <circle cx="136" cy="86" r="6" />
                  </g>
                </svg>

                {/* Mascot 1 (Upper-Center Background Plane): Cleansing Shampoo */}
                <div className="absolute left-[34%] top-[3%] z-10 h-[116px] sm:left-[35%] sm:h-[154px] lg:h-[172px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[74%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
                  />
                  <img
                    src={mascotShampoo}
                    alt="PlumpKin Cleansing Shampoo mascot with soft foam"
                    width={291}
                    height={343}
                    loading="lazy"
                    decoding="async"
                    className="relative h-full w-auto object-contain"
                  />
                </div>

                {/* Mascot 2 (Lower-Left Midground Plane): Body Wash */}
                <div className="absolute bottom-[8%] left-[2%] z-20 h-[126px] sm:left-[3%] sm:h-[168px] lg:h-[188px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-1/2 h-3.5 w-[78%] -translate-x-1/2 rounded-full bg-warm-cocoa/10 blur-[2px]"
                  />
                  <img
                    src={mascotBodyWash}
                    alt="PlumpKin Body Wash mascot enjoying gentle bath bubbles"
                    width={276}
                    height={344}
                    loading="lazy"
                    decoding="async"
                    className="relative h-full w-auto object-contain"
                  />
                </div>

                {/* Mascot 3 (Lower-Right Foreground Plane): Body Lotion */}
                <div className="absolute bottom-[4%] right-[2%] z-30 h-[134px] sm:right-[3%] sm:h-[180px] lg:h-[202px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-[76%] -translate-x-1/2 rounded-full bg-warm-cocoa/12 blur-[2px]"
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
            </div>

            {/* Minimal Editorial Story Copy */}
            <div className="lg:col-span-5 max-w-md space-y-4">
              <h2
                style={{ fontSize: 'clamp(1.875rem, 1.45rem + 1.3vw, 2.625rem)' }}
                className="font-display font-semibold leading-[1.18] tracking-[-0.015em] text-warm-cocoa"
              >
                Meet your little skincare buddies.
              </h2>
              <p className="font-sans text-[16px] sm:text-[18px] font-normal leading-relaxed text-warm-cocoa/85">
                Three little friends. One thoughtful approach to everyday care.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
