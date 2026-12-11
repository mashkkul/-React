import { NavLink } from 'react-router-dom';

interface NavigationProps {
  favoritesCount: number;
}

export function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Основная навигация"
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6"
      >
        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'font-semibold text-slate-900 underline'
                : 'text-slate-600 hover:text-slate-900'
            }
          >
            Каталог
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? 'font-semibold text-slate-900 underline'
                : 'text-slate-600 hover:text-slate-900'
            }
          >
            Избранное ({favoritesCount})
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
