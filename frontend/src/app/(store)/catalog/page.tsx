"use client";

import CardProduct from "@/components/shadcn-studio/card/card-12";
import { CatalogSkeleton } from "@/components/skeletons/CatalogSkeleton";
import { Loader } from "@/components/ui/loader";
import { useInfiniteProducts } from "@/hooks/use-infinity-pagination";

export default function CatalogPage() {
  const { products, loading, loadingMore, error, hasMore, setObserver } =
    useInfiniteProducts();

  if (loading && products.length === 0) {
    return <CatalogSkeleton />;
  }

  return (
    <div className="flex flex-col px-10 xl:px-0">
      {error && products.length === 0 ? (
        <p className="py-16 text-center text-sm text-red-500">
          Ошибка загрузки товаров: {error.message}
        </p>
      ) : (
        <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-4 py-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.map((product) => (
            <CardProduct key={product.id} data={product} />
          ))}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="py-16 text-center text-sm text-neutral-500">
          Товары не найдены
        </p>
      )}

      <div
        ref={setObserver}
        className="flex min-h-24 items-center justify-center py-6"
      >
        {loadingMore && (
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <Loader label="Загрузка товаров…" />
            <span>Загрузка товаров…</span>
          </div>
        )}

        {error && products.length > 0 && (
          <p className="text-sm text-red-500">
            Не удалось загрузить ещё товары: {error.message}
          </p>
        )}

        {!hasMore && products.length > 0 && (
          <p className="text-sm text-neutral-400">Вы посмотрели все товары</p>
        )}
      </div>
    </div>
  );
}
