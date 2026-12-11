import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">404</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900">
        Маршрут не найден
      </h1>
      <p className="mt-2 text-slate-600">
        Запрошенная страница не существует. Перейдите в каталог или избранное.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          to="/"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          В каталог
        </Link>
        <Link
          to="/favorites"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
        >
          В избранное
        </Link>
      </div>
    </section>
  );
}