import { Skeleton } from "@/components/ui/skeleton";

export function FormPageSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Загрузка формы"
      className="mx-auto w-full max-w-screen-2xl p-4 sm:p-8"
    >
      <div className="mb-8">
        <Skeleton className="h-9 w-72 max-w-full" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
      </div>

      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:p-10">
        <div className="space-y-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="min-h-[320px] w-full rounded-2xl lg:min-h-[400px]" />
          <Skeleton className="h-3 w-64 max-w-full" />
        </div>

        <div className="space-y-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-14 w-full rounded-xl" />
            </div>
          ))}

          <Skeleton className="h-14 w-full rounded-xl" />
        </div>
      </div>

      <span className="sr-only">Загрузка формы…</span>
    </div>
  );
}
