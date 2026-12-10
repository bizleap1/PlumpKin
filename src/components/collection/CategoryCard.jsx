import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/collections/${category.slug}`}
      className={`group flex flex-col justify-between overflow-hidden rounded-card ${category.bgClass} border border-warm-cocoa/10 transition-colors duration-brand hover:border-warm-cocoa/25`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-oat-foam">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 font-sans text-[11px] font-bold tracking-wide ${category.badgeClass}`}
          >
            {category.shortLabel}
          </span>
          <h3 className="mt-2.5 font-display text-lg font-bold text-warm-cocoa">
            {category.name}
          </h3>
          <p className="mt-1 font-sans text-sm leading-relaxed text-warm-cocoa/80 line-clamp-2">
            {category.description}
          </p>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-bold text-natural-green group-hover:gap-2.5 transition-all">
          <span>Explore</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
