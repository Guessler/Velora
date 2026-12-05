import CardProductSkeleton from "./CardProductSkeleton";

type CatalogSkeletonProps = {
  count?: number;
};

export function CatalogSkeleton({ count = 20 }: CatalogSkeletonProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Загрузка каталога"
      className="flex flex-col px-10 xl:px-0"
    >
      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-4 py-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: count }, (_, index) => (
          <CardProductSkeleton key={index} />
        ))}
      </div>
      <span className="sr-only">Загрузка товаров…</span>
    </div>
  );
}
