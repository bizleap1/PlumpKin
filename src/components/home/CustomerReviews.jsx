// Renders customer reviews only when genuine approved reviews are supplied.
// Omitted intentionally until verified parent reviews are available.
export default function CustomerReviews({ reviews = [] }) {
  if (!Array.isArray(reviews) || reviews.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="w-full bg-oat-tint py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 md:px-[7%]">
        <div className="max-w-2xl">
          <p className="font-sans text-[13px] font-bold uppercase tracking-[1.5px] text-warm-cocoa/75">
            Parent Stories
          </p>
          <h2
            id="customer-reviews-heading"
            style={{ fontSize: 'clamp(1.875rem, 1.5rem + 1.2vw, 2.75rem)' }}
            className="mt-2 font-display font-semibold leading-[1.2] tracking-[-0.015em] text-warm-cocoa"
          >
            Loved by little ones. Trusted by parents.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-warm-cocoa/15 pt-8">
          {reviews.map((item) => (
            <figure key={item.id} className="flex flex-col justify-between space-y-4">
              <blockquote className="font-display text-lg font-medium leading-relaxed text-warm-cocoa">
                {item.quote}
              </blockquote>
              <figcaption className="pt-1">
                <p className="font-sans text-sm font-semibold text-warm-cocoa">{item.author}</p>
                {item.context && (
                  <p className="font-sans text-xs font-normal text-warm-cocoa/70">{item.context}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
