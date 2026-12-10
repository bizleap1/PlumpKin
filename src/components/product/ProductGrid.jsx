import { useState } from 'react';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';

export default function ProductGrid({ products = [], columns = 4 }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const gridCols =
    columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <div className={`grid ${gridCols} gap-6`}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
