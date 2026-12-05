import { Skeleton } from "@/components/ui/skeleton";

const specificationRows = Array.from({ length: 5 });

export function ProductPageSkeleton() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Загрузка товара"
      className="min-h-screen overflow-x-clip bg-neutral-50 pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-3 py-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-2" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-2" />
          <Skeleton className="h-4 w-40" />
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_340px] lg:gap-6">
          <section className="min-w-0">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-8">
              <Skeleton className="aspect-square w-full rounded-xl" />
            </div>

            <div className="mt-4 flex gap-3 overflow-hidden px-1 pb-3">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton
                  key={index}
                  className="size-20 shrink-0 rounded-xl sm:size-24"
                />
              ))}
            </div>
          </section>

          <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-6 w-24 rounded-md" />
              <Skeleton className="h-4 w-20" />
            </div>

            <Skeleton className="mt-4 h-7 w-5/6" />
            <Skeleton className="mt-2 h-7 w-3/5" />

            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-neutral-100 pb-4">
              <Skeleton className="h-8 w-16 rounded-lg" />
              <Skeleton className="h-4 w-28" />
            </div>

            <Skeleton className="mt-5 h-4 w-24" />

            <div className="mt-3 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
            </div>

            <Skeleton className="mt-6 h-4 w-28" />

            <div className="mt-3 divide-y divide-neutral-100">
              {specificationRows.map((_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          </section>

          <aside className="min-w-0">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-2">
                <Skeleton className="size-5 rounded" />
                <Skeleton className="h-4 w-24" />
              </div>

              <Skeleton className="mt-3 h-9 w-40" />
              <Skeleton className="mt-5 h-24 w-full rounded-xl" />
              <Skeleton className="mt-5 h-4 w-20" />
              <Skeleton className="mt-2 h-11 w-36 rounded-lg" />
              <Skeleton className="mt-5 h-12 w-full rounded-xl" />
              <Skeleton className="mt-2 h-11 w-full rounded-xl" />

              <div className="mt-6 space-y-4 border-t border-neutral-100 pt-5">
                {Array.from({ length: 2 }, (_, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Skeleton className="mt-0.5 size-5 shrink-0 rounded" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-3 w-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
          <Skeleton className="h-6 w-48" />

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="rounded-xl border border-neutral-100 bg-neutral-50 p-4"
              >
                <Skeleton className="h-3 w-20" />
                <Skeleton className="mt-2 h-4 w-3/4" />
              </div>
            ))}
          </div>
        </section>
      </div>

      <span className="sr-only">Загрузка товара…</span>
    </main>
  );
}
