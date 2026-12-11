import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: number) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <h2 className="mt-1 break-words text-base font-semibold text-slate-900">
          <Link
            to={`/products/${product.id}`}
            className="hover:underline"
          >
            {product.title}
          </Link>
        </h2>
        <p className="mt-3 text-lg font-bold text-slate-800">
          {product.price}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  );
}
