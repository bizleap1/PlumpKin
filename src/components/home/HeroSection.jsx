import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import shampooMp4 from '../../assets/videos/shampoo-hero.mp4';
import shampooMobileMp4 from '../../assets/videos/shampoo-hero-mobile.mp4';
import shampooWebm from '../../assets/videos/shampoo-hero.webm';
import shampooPoster from '../../assets/videos/shampoo-hero-poster.webp';

// Edge-sampled studio room palette from Plumpkin_hero_clean so wider/taller viewports extend seamlessly
const HERO_LEFT_WALL_GRADIENT =
  'linear-gradient(180deg, #CADAD7 0%, #DDD6C6 52%, #EDE9DD 100%)';

const HERO_TALL_STUDIO_GRADIENT =
  'linear-gradient(180deg, #CADAD7 0%, #DADCD4 24%, #E6E3D7 55%, #EDE9DD 82%, #E9E1D4 100%)';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
};

function computeHeroLayout(w, h) {
  const availH = Math.max(h, 520);
  const ratio = w / availH;

  let mode = 'standard-desktop';
  if (w < 768 || (w < 1024 && ratio < 1.25)) {
    mode = 'stacked';
  } else if (ratio > 1.86) {
    mode = 'ultrawide';
  } else if (ratio < 1.68) {
    mode = 'taller-desktop';
  }

  return {
    heroMode: mode,
    isCompactDesktop: mode !== 'stacked' && w < 1200,
  };
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [motionPaused, setMotionPaused] = useState(Boolean(reduceMotion));
  const [layoutState, setLayoutState] = useState(() => {
    if (typeof window === 'undefined') {
      return { heroMode: 'standard-desktop', isCompactDesktop: false };
    }
    return computeHeroLayout(window.innerWidth, window.innerHeight);
  });

  // Dynamically measure actual navbar height & viewport ratio across resizes and browser zoom
  useEffect(() => {
    const updateMeasurements = () => {
      const headerEl = document.querySelector('header');
      const measuredNavH = headerEl
        ? Math.round(headerEl.getBoundingClientRect().height)
        : window.innerWidth < 640
        ? 64
        : 72;

      if (sectionRef.current) {
        sectionRef.current.style.setProperty('--hero-nav-h', `${measuredNavH}px`);
      }

      const next = computeHeroLayout(window.innerWidth, window.innerHeight);
      setLayoutState((prev) =>
        prev.heroMode === next.heroMode && prev.isCompactDesktop === next.isCompactDesktop
          ? prev
          : next
      );
    };

    updateMeasurements();

    const ro = new ResizeObserver(updateMeasurements);
    const headerEl = document.querySelector('header');
    if (headerEl) ro.observe(headerEl);
    if (sectionRef.current) ro.observe(sectionRef.current);
    window.addEventListener('resize', updateMeasurements);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMeasurements);
    };
  }, []);

  const { heroMode, isCompactDesktop } = layoutState;
  const isStacked = heroMode === 'stacked';
  const isUltrawide = heroMode === 'ultrawide';
  const isTallerDesktop = heroMode === 'taller-desktop';

  // Continuous playback respecting prefers-reduced-motion; never interrupts on hover or desktop resize
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduceMotion) {
      video.pause();
      setMotionPaused(true);
      return;
    }

    setMotionPaused(false);
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [reduceMotion, isStacked]);

  const handleToggleMotion = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setMotionPaused(false);
    } else {
      video.pause();
      setMotionPaused(true);
    }
  };

  const heroInlineStyle = isStacked
    ? undefined
    : {
        height: '100dvh',
        minHeight: '520px',
        backgroundImage: isTallerDesktop
          ? HERO_TALL_STUDIO_GRADIENT
          : HERO_LEFT_WALL_GRADIENT,
      };

  const stackedWrapperStyle = isStacked
    ? { backgroundImage: HERO_TALL_STUDIO_GRADIENT }
    : undefined;

  const videoMaskStyle = isStacked
    ? {
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 7%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 7%)',
      }
    : isUltrawide
    ? {
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%)',
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%)',
      }
    : isTallerDesktop
    ? {
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
      }
    : undefined;

  return (
    <section
      ref={sectionRef}
      aria-label="PlumpKin Cleansing Shampoo showcase"
      style={heroInlineStyle}
      className="relative w-full overflow-hidden bg-warm-cream"
    >
      {/* Keyboard/screen-reader accessible motion control (invisible unless focused by keyboard) */}
      <button
        type="button"
        onClick={handleToggleMotion}
        aria-pressed={motionPaused}
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:bottom-4 focus:z-30 focus:rounded-btn focus:bg-warm-cocoa focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:font-semibold focus:text-warm-cream focus:outline focus:outline-2 focus:outline-warm-cream"
      >
        {motionPaused ? 'Resume background animation' : 'Pause background animation'}
      </button>

      {/* Hero Video Layer */}
      <div
        style={stackedWrapperStyle}
        className={
          isStacked
            ? 'pt-16 sm:pt-[72px] w-full'
            : 'pointer-events-none absolute inset-0 overflow-hidden'
        }
      >
        <div
          className={
            isStacked
              ? 'relative aspect-video w-full overflow-hidden'
              : isTallerDesktop
              ? 'relative flex h-full w-full items-center pt-[var(--hero-nav-h,72px)]'
              : 'h-full w-full'
          }
        >
          <video
            ref={videoRef}
            key={isStacked ? 'shampoo-hero-mobile' : 'shampoo-hero-desktop'}
            autoPlay={!reduceMotion}
            muted
            loop
            playsInline
            preload="metadata"
            poster={shampooPoster}
            width={1920}
            height={1080}
            aria-hidden="true"
            style={videoMaskStyle}
            className={
              isStacked
                ? 'h-full w-full object-cover object-center'
                : isUltrawide
                ? 'ml-auto block h-full w-auto max-w-none aspect-video object-cover object-right'
                : isTallerDesktop
                ? 'block w-full aspect-video object-cover object-center'
                : 'h-full w-full object-cover object-right'
            }
          >
            {!isStacked && <source src={shampooWebm} type="video/webm" />}
            <source src={isStacked ? shampooMobileMp4 : shampooMp4} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Editorial Hero Content (left negative space, aligned cleanly beside animation) */}
      <div
        className={
          isStacked
            ? 'relative z-10 bg-warm-cream px-5 py-8 sm:px-8 sm:py-10'
            : `relative z-10 flex h-full items-center pt-[var(--hero-nav-h,72px)] ${
                isTallerDesktop
                  ? 'pl-[clamp(1.5rem,4.5vw,4.75rem)]'
                  : 'pl-[clamp(1.5rem,5.2vw,5.5rem)]'
              } pr-4`
        }
      >
        <motion.div
          variants={reduceMotion ? undefined : containerVariants}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'visible'}
          className={
            isStacked
              ? 'w-full max-w-xl'
              : isCompactDesktop
              ? 'w-[37%] max-w-[360px]'
              : 'w-[40%] max-w-[560px]'
          }
        >
          <motion.p
            variants={reduceMotion ? undefined : itemVariants}
            className="font-sans text-[13px] sm:text-[14px] font-semibold uppercase tracking-[2px] text-warm-cocoa"
          >
            PLUMPKIN CLEANSING SHAMPOO
          </motion.p>

          <motion.h1
            variants={reduceMotion ? undefined : itemVariants}
            style={
              isStacked
                ? { fontSize: 'clamp(2.375rem, 8vw, 3.125rem)' }
                : isCompactDesktop
                ? { fontSize: 'clamp(2.25rem, 3.55vw, 2.875rem)' }
                : { fontSize: 'clamp(3rem, 4.2vw, 4.875rem)' }
            }
            className="mt-4 sm:mt-5 font-display font-semibold leading-[1.06] tracking-[-0.02em] text-warm-cocoa"
          >
            <span className="block">Little bubbles.</span>
            <span className="block">Big giggles.</span>
          </motion.h1>

          <motion.p
            variants={reduceMotion ? undefined : itemVariants}
            style={
              isStacked
                ? { fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }
                : isCompactDesktop
                ? { fontSize: 'clamp(0.95rem, 1.35vw, 1.125rem)' }
                : { fontSize: 'clamp(1.0625rem, 1.12vw, 1.25rem)' }
            }
            className="mt-5 sm:mt-6 font-sans font-normal leading-[1.65] text-warm-cocoa max-w-[33ch]"
          >
            Make hair-wash days a little more joyful with Plumpkin&apos;s gentle care for little
            ones.
          </motion.p>

          <motion.div
            variants={reduceMotion ? undefined : itemVariants}
            className={`mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4 ${
              isCompactDesktop ? 'sm:flex-wrap' : 'sm:flex-nowrap'
            }`}
          >
            <Link
              to="/product/gentle-cleansing-shampoo"
              className="group inline-flex items-center justify-center gap-2 rounded-btn border border-warm-cocoa bg-warm-cocoa px-6 sm:px-7 py-3.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream whitespace-nowrap transition-colors duration-brand hover:border-warm-cocoaDeep hover:bg-warm-cocoaDeep"
            >
              <span>Shop Shampoo</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-brand group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/shop"
              className="group inline-flex items-center justify-center gap-2 rounded-btn border border-warm-cocoa bg-warm-cream/40 px-6 sm:px-7 py-3.5 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cocoa whitespace-nowrap transition-colors duration-brand hover:bg-warm-cocoa hover:text-warm-cream"
            >
              <span>Explore Collection</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-brand group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
