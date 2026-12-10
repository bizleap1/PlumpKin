import { useEffect, useState } from 'react';

const TRUST_ITEMS = [
  {
    id: 'pumpkin-seed-oil',
    title: 'Pumpkin Seed Oil',
    description: 'Botanical core across our range',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0 text-warm-cocoa"
        aria-hidden="true"
      >
        <path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11.5-6-11.5Z" />
        <path d="M9.5 15.5a2.5 2.5 0 0 0 2.5 2.5" />
      </svg>
    ),
  },
  {
    id: 'dermatologically-tested',
    title: 'Dermatologically Tested',
    description: 'Gentle care for delicate skin',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0 text-warm-cocoa"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 9.8C8 19.3 5 15.5 5 11V6l7-3Z" />
        <path d="M9.2 12.2l1.9 1.9 3.8-4" />
      </svg>
    ),
  },
  {
    id: 'paediatrician-tested',
    title: 'Paediatrician Tested',
    description: 'Thoughtful childhood formulas',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0 text-warm-cocoa"
        aria-hidden="true"
      >
        <path d="M12 20.5s-7-4.5-8.5-9.2C2.3 7.7 4.9 4.5 8.2 4.5c1.8 0 3.1.9 3.8 2 .7-1.1 2-2 3.8-2 3.3 0 5.9 3.2 4.7 6.8-1.5 4.7-8.5 9.2-8.5 9.2Z" />
      </svg>
    ),
  },
  {
    id: 'ages-3-12',
    title: 'Made for Ages 3–12',
    description: 'Tailored for growing kids',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0 text-warm-cocoa"
        aria-hidden="true"
      >
        <path d="M12 3v3" />
        <path d="M5.6 5.6l2.1 2.1" />
        <path d="M18.4 5.6l-2.1 2.1" />
        <circle cx="12" cy="14" r="5" />
      </svg>
    ),
  },
];

function TrustTrackGroup({ hidden = false }) {
  // Repeat twice per half-track so each half spans >2560px seamlessly with identical gaps and dividers
  const items = [...TRUST_ITEMS, ...TRUST_ITEMS];

  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, idx) => (
        <li
          key={`${item.id}-${idx}`}
          className="flex shrink-0 items-center gap-3.5 px-6 sm:px-8 lg:px-10 border-r border-warm-cocoa/15"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-warm-cocoa/15 bg-warm-cream/65">
            {item.icon}
          </span>
          <div className="whitespace-nowrap">
            <p className="font-display text-[15px] sm:text-[16px] font-medium leading-snug text-warm-cocoa">
              {item.title}
            </p>
            <p className="mt-0.5 font-sans text-xs sm:text-[13px] font-normal leading-snug text-warm-cocoa/75">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function BrandTrustStrip() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="w-full bg-warm-cream pt-4 md:pt-7">
      <section
        aria-label="PlumpKin product care highlights"
        className="relative w-full overflow-hidden bg-oat-foam border-y border-warm-cocoa/10 text-warm-cocoa"
      >
        <div className="py-4 sm:py-5 lg:py-6">
          {prefersReducedMotion ? (
            <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
              <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 lg:gap-0 lg:divide-x lg:divide-warm-cocoa/15">
                {TRUST_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 lg:px-6 first:lg:pl-0 last:lg:pr-0"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-warm-cocoa/15 bg-warm-cream/65">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] sm:text-[16px] font-medium leading-snug text-warm-cocoa">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-sans text-xs sm:text-[13px] font-normal leading-snug text-warm-cocoa/75">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div
              tabIndex={0}
              aria-label="Scrolling product care highlights — hover or focus to pause"
              className="plumpkin-marquee-container relative w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-[-2px]"
            >
              <div className="plumpkin-marquee-track">
                <TrustTrackGroup />
                <TrustTrackGroup hidden />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
