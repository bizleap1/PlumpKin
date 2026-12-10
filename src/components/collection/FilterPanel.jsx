import { CATEGORIES } from '../../data/products';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', max: Infinity },
  { id: 'under-20', label: 'Under $20', max: 19.99 },
  { id: 'under-25', label: 'Under $25', max: 24.99 },
  { id: 'over-25', label: '$25 & Gift Sets', min: 25, max: Infinity },
];

export default function FilterPanel({
  selectedCategory,
  onCategoryChange,
  selectedPriceId,
  onPriceChange,
  hideCategoryFilter = false,
  onReset,
}) {
  return (
    <div className="space-y-6">
      {!hideCategoryFilter && (
        <div>
          <h3 className="font-display text-base font-bold text-warm-cocoa mb-3">Category</h3>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`w-full text-left rounded-btn px-3 py-2 font-sans text-sm font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-natural-green text-warm-cream'
                  : 'text-warm-cocoa/85 hover:bg-oat-foam'
              }`}
            >
              All Products
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.slug)}
                className={`w-full text-left rounded-btn px-3 py-2 font-sans text-sm font-semibold transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-natural-green text-warm-cream'
                    : 'text-warm-cocoa/85 hover:bg-oat-foam'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-display text-base font-bold text-warm-cocoa mb-3">Price Range</h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => onPriceChange(range.id)}
              className={`w-full text-left rounded-btn px-3 py-2 font-sans text-sm font-semibold transition-colors ${
                selectedPriceId === range.id
                  ? 'bg-natural-green text-warm-cream'
                  : 'text-warm-cocoa/85 hover:bg-oat-foam'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="font-sans text-xs font-bold text-natural-green underline underline-offset-4 hover:text-warm-cocoa"
        >
          Reset all filters
        </button>
      )}
    </div>
  );
}

export { PRICE_RANGES };
