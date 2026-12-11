import { ProductList } from '../components/ProductList';
import { RequestState } from '../components/RequestState';
import { SearchForm } from '../components/SearchForm';
import type { Product } from '../types';

interface CatalogPageProps {
  products: Product[];
  isLoading: boolean;
  hasError: boolean;
  searchQuery: string;
  favoriteIds: number[];
  onSearch: (query: string) => void;
  onResetSearch: () => void;
  onToggleFavorite: (productId: number) => void;
}

export function CatalogPage({
  products,
  isLoading,
  hasError,
  searchQuery,
  favoriteIds,
  onSearch,
  onResetSearch,
  onToggleFavorite,
}: CatalogPageProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(normalizedQuery)
      )
    : products;

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Каталог товаров
      </h1>

      <SearchForm onSearch={onSearch} />

      <RequestState isLoading={isLoading} hasError={hasError} />

      {!isLoading && !hasError && (
        <>
          {filteredProducts.length > 0 ? (
            <ProductList
              products={filteredProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ) : (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="text-slate-700">Товары не найдены</p>
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-3 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  Сбросить поиск
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );

  function handleReset() {
    onResetSearch();
  }
}