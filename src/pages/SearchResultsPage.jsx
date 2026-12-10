import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from '../components/common/Container';
import SearchBar from '../components/common/SearchBar';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import { productService } from '../services/productService';

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = useMemo(
    () => productService.filterAndSortProducts({ search: query }),
    [query]
  );

  return (
    <div className="py-12 sm:py-16 bg-warm-cream">
      <Container>
        <div className="max-w-2xl mb-10 space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
            Search Essentials
          </h1>
          <SearchBar
            initialValue={query}
            onSearch={(val) => {
              if (val) {
                setSearchParams({ q: val });
              } else {
                setSearchParams({});
              }
            }}
          />
          {query && (
            <p className="font-sans text-sm text-warm-cocoa/75">
              {results.length} {results.length === 1 ? 'result' : 'results'} for “{query}”
            </p>
          )}
        </div>

        {results.length === 0 ? (
          <EmptyState
            title="Nothing matched that search"
            description="Try searching for wash, shampoo, lotion, oil, or gift sets."
            actionLabel="Browse Shop All"
            actionTo="/shop"
            mascotPose="shampoo"
          />
        ) : (
          <ProductGrid products={results} columns={4} />
        )}
      </Container>
    </div>
  );
}
