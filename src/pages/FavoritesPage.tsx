import { ProductList } from '../components/ProductList';
import { RequestState } from '../components/RequestState';
import type { Product } from '../types';

interface FavoritesPageProps {
  products: Product[];
  favoriteIds: number[];
  isLoading: boolean;
  hasError: boolean;
  onToggleFavorite: (productId: number) => void;
}

export function FavoritesPage({
  products,
  favoriteIds,
  isLoading,
  hasError,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Избранное
      </h1>

      <RequestState isLoading={isLoading} hasError={hasError} />

      {!isLoading && !hasError && (
        <>
          {favoriteProducts.length > 0 ? (
            <ProductList
              products={favoriteProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ) : (
            <p className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-slate-700">
              В избранном пока ничего нет
            </p>
          )}
        </>
      )}
    </section>
  );
}