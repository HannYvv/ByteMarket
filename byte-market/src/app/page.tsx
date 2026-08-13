'use client';

import { useEffect, useState } from 'react';
import { Product, ProductFilters } from '@/types';
import { ProductService } from '@/services/productService';
import { ProductCard } from '@/components/products/ProductCard';
import { FilterBar } from '@/components/products/FilterBar';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<ProductFilters>({
    category: 'Todos',
    sortByPrice: 'none',
    searchQuery: '',
  });

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await ProductService.getProducts(filters);
      setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, [filters]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Catálogo de Hardware
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Explora los componentes de última generación al mejor precio del mercado.
          </p>
        </header>

        <FilterBar filters={filters} onFilterChange={setFilters} />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 bg-slate-900 border border-slate-800 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-xl">
            <p className="text-slate-400 text-lg">
              No se encontraron productos con los filtros seleccionados.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}