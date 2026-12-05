import { Skeleton } from "@/components/ui/skeleton";

export function SellerDashboardSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Загрузка кабинета продавца"
      className="w-full space-y-8 pt-8"
    >
      <div>
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="mt-2 h-4 w-96 max-w-full" />
      </div>

      <div className="rounded-2xl bg-black p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="size-12 shrink-0 rounded-xl bg-white/10" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-40 bg-white/10" />
            <Skeleton className="h-4 w-64 max-w-full bg-white/10" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="size-11 rounded-xl" />
              <Skeleton className="size-5 rounded" />
            </div>

            <Skeleton className="mt-5 h-5 w-36" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-3/4" />
          </div>
        ))}
      </div>

      <span className="sr-only">Загрузка кабинета продавца…</span>
    </div>
  );
}
