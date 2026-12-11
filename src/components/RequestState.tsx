interface RequestStateProps {
  isLoading: boolean;
  hasError: boolean;
}

export function RequestState({ isLoading, hasError }: RequestStateProps) {
  if (isLoading) {
    return (
      <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
        Загрузка товаров...
      </p>
    );
  }

  if (hasError) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        Не удалось загрузить товары
      </p>
    );
  }

  return null;
}