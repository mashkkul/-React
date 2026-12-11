import { Link, useParams } from 'react-router-dom';
import { RequestState } from '../components/RequestState';
import type { Product } from '../types';

interface ProductPageProps {
  products: Product[];
  favoriteIds: number[];
  isLoading: boolean;
  hasError: boolean;
  onToggleFavorite: (productId: number) => void;
}

export function ProductPage({
  products,
  favoriteIds,
  isLoading,
  hasError,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams<{ id: string }>();

  if (isLoading || hasError) {
    return <RequestState isLoading={isLoading} hasError={hasError} />;
  }

  const productId = Number(id);
  const product = Number.isInteger(productId)
    ? products.find((item) => item.id === productId)
    : undefined;

  if (!product) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Товар не найден</h1>
        <p className="mt-2 text-slate-600">
          Проверьте адрес или вернитесь к списку товаров.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          В каталог
        </Link>
      </section>
    );
  }

  const isFavorite = favoriteIds.includes(product.id);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {product.category}
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        {product.title}
      </h1>
      <p className="mt-4 text-2xl font-bold text-slate-800">
        {product.price}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </button>

        <Link
          to="/"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Вернуться в каталог
        </Link>
      </div>
    </section>
  );
}