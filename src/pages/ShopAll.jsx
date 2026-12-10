import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import Container from '../components/common/Container';
import SearchBar from '../components/common/SearchBar';
import FilterPanel, { PRICE_RANGES } from '../components/collection/FilterPanel';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import { productService } from '../services/productService';

export default function ShopAll() {
  const [selectedPriceId, setSelectedPriceId] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const priceRange = PRICE_RANGES.find((r) => r.id === selectedPriceId) || PRICE_RANGES[0];

  const products = useMemo(
    () =>
      productService.filterAndSortProducts({
        category: 'all',
        minPrice: priceRange.min ?? 0,
        maxPrice: priceRange.max ?? Infinity,
        search,
        sort,
      }),
    [priceRange, search, sort]
  );

  const handleReset = () => {
    setSelectedPriceId('all');
    setSearch('');
    setSort('featured');
  };

  return (
    <div className="py-10 sm:py-14 bg-warm-cream">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 font-sans text-xs font-semibold text-warm-cocoa/70">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="hover:text-warm-cocoa">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-warm-cocoa font-bold">
              Shop All
            </li>
          </ol>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-warm-cocoa/15">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
              Shop All Essentials
            </h1>
            <p className="mt-2 font-sans text-base text-warm-cocoa/80 max-w-xl">
              Explore our full prototype line of gentle cleansers, lightweight lotions, soothing
              oils, and keepsake gift sets.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <SearchBar
              initialValue={search}
              onSearch={setSearch}
              placeholder="Filter by product name..."
              className="w-full sm:w-64"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 rounded-btn border border-warm-cocoa/20 bg-white px-4 py-2.5 font-sans text-sm font-bold text-warm-cocoa"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Filters</span>
              </button>

              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-btn border border-warm-cocoa/20 bg-white px-3.5 py-2.5 font-sans text-sm font-semibold text-warm-cocoa focus:border-natural-green focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 rounded-card border border-warm-cocoa/10 bg-oat-tint p-6">
              <FilterPanel
                hideCategoryFilter
                selectedCategory="all"
                onCategoryChange={undefined}
                selectedPriceId={selectedPriceId}
                onPriceChange={setSelectedPriceId}
                onReset={handleReset}
              />
            </div>
          </aside>

          <div className="lg:col-span-9">
            <p className="mb-5 font-sans text-sm font-semibold text-warm-cocoa/75">
              Showing {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>

            {products.length === 0 ? (
              <EmptyState
                title="No matching essentials found"
                description="Try clearing a filter or adjusting your search term to explore the full collection."
                actionLabel="Reset Filters"
                onAction={handleReset}
                mascotPose="lotion"
              />
            ) : (
              <ProductGrid products={products} columns={3} />
            )}
          </div>
        </div>
      </Container>

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-warm-cocoa/35 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full max-w-xs bg-warm-cream h-full p-6 overflow-y-auto border-l border-warm-cocoa/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-warm-cocoa/15">
              <h2 className="font-display text-lg font-bold text-warm-cocoa">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-9 w-9 items-center justify-center rounded-btn text-warm-cocoa hover:bg-oat-foam"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <FilterPanel
              hideCategoryFilter
              selectedCategory="all"
              onCategoryChange={undefined}
              selectedPriceId={selectedPriceId}
              onPriceChange={(price) => {
                setSelectedPriceId(price);
                setMobileFiltersOpen(false);
              }}
              onReset={() => {
                handleReset();
                setMobileFiltersOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
