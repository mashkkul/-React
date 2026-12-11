import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { CatalogPage } from './pages/CatalogPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductPage } from './pages/ProductPage';
import type { DummyJsonProductsResponse, Product } from './types';

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setIsLoading(true);
      setHasError(false);

      try {
        const response = await fetch(PRODUCTS_URL);
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data: DummyJsonProductsResponse = await response.json();
        if (!ignore) {
          setProducts(Array.isArray(data.products) ? data.products : []);
        }
      } catch {
        if (!ignore) {
          setHasError(true);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((prevIds) =>
      prevIds.includes(productId)
        ? prevIds.filter((id) => id !== productId)
        : [...prevIds, productId]
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favoriteIds.length} />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                isLoading={isLoading}
                hasError={hasError}
                searchQuery={searchQuery}
                favoriteIds={favoriteIds}
                onSearch={setSearchQuery}
                onResetSearch={() => setSearchQuery('')}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                favoriteIds={favoriteIds}
                isLoading={isLoading}
                hasError={hasError}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                favoriteIds={favoriteIds}
                isLoading={isLoading}
                hasError={hasError}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

