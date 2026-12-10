import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import Container from '../components/common/Container';
import FilterPanel, { PRICE_RANGES } from '../components/collection/FilterPanel';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import SearchBar from '../components/common/SearchBar';
import { productService } from '../services/productService';

export default function CollectionPage() {
  const { slug } = useParams();
  const category = productService.getCategoryBySlug(slug);

  const [selectedPriceId, setSelectedPriceId] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedPriceId('all');
    setSearch('');
    setSort('featured');
  }, [slug]);

  const priceRange = PRICE_RANGES.find((r) => r.id === selectedPriceId) || PRICE_RANGES[0];

  const products = useMemo(() => {
    if (!category) return [];
    return productService.filterAndSortProducts({
      category: category.slug,
      minPrice: priceRange.min ?? 0,
      maxPrice: priceRange.max ?? Infinity,
      search,
      sort,
    });
  }, [category, priceRange, search, sort]);

  if (!category) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Collection not found"
          description="This skincare collection doesn’t exist yet. Let’s take you back to all essentials."
          actionLabel="View Shop All"
          actionTo="/shop"
          mascotPose="shampoo"
        />
      </Container>
    );
  }

  return (
    <div className="bg-warm-cream pb-16">
      <section className={`${category.bgClass} border-b border-warm-cocoa/10 py-10 sm:py-14`}>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-5 font-sans text-xs font-semibold text-warm-cocoa/75">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-warm-cocoa">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/shop" className="hover:text-warm-cocoa">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-bold text-warm-cocoa">
                {category.name}
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl space-y-3">
            <span
              className={`inline-block rounded-full px-3 py-1 font-sans text-xs font-bold ${category.badgeClass}`}
            >
              {category.shortLabel}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
              {category.name}
            </h1>
            <p className="font-sans text-base sm:text-[17px] text-warm-cocoa/85">
              {category.description}
            </p>
          </div>
        </Container>
      </section>

      <Container className="pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-warm-cocoa/10">
          <p className="font-sans text-sm font-semibold text-warm-cocoa/75">
            {products.length} {products.length === 1 ? 'item' : 'items'} in {category.name}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <SearchBar
              initialValue={search}
              onSearch={setSearch}
              placeholder={`Search ${category.name.toLowerCase()}...`}
              className="w-full sm:w-60"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 rounded-btn border border-warm-cocoa/20 bg-white px-4 py-2.5 font-sans text-sm font-bold text-warm-cocoa"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Price</span>
              </button>
              <label htmlFor="collection-sort" className="sr-only">
                Sort collection
              </label>
              <select
                id="collection-sort"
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
            <div className="rounded-card border border-warm-cocoa/10 bg-oat-tint p-6">
              <FilterPanel
                hideCategoryFilter
                selectedPriceId={selectedPriceId}
                onPriceChange={setSelectedPriceId}
                onReset={() => {
                  setSelectedPriceId('all');
                  setSearch('');
                }}
              />
            </div>
          </aside>

          <div className="lg:col-span-9">
            {products.length === 0 ? (
              <EmptyState
                title="No items match these filters"
                description="Reset your price or search filter to see every item in this collection."
                actionLabel="Reset Filters"
                onAction={() => {
                  setSelectedPriceId('all');
                  setSearch('');
                }}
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
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-warm-cocoa/35"
          role="dialog"
          aria-modal="true"
          aria-label="Filter collection"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full max-w-xs bg-warm-cream h-full p-6 border-l border-warm-cocoa/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-warm-cocoa/15">
              <h2 className="font-display text-lg font-bold text-warm-cocoa">Filter by Price</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-btn text-warm-cocoa"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel
              hideCategoryFilter
              selectedPriceId={selectedPriceId}
              onPriceChange={(p) => {
                setSelectedPriceId(p);
                setMobileFiltersOpen(false);
              }}
              onReset={() => {
                setSelectedPriceId('all');
                setSearch('');
                setMobileFiltersOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
