import { Skeleton } from "@/components/ui/skeleton";

export function ProfileSkeleton() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Загрузка профиля"
      className="min-h-[calc(100vh-6rem)] bg-neutral-950 px-4 py-12 text-white sm:px-6 sm:py-16"
    >
      <div className="mx-auto w-full max-w-4xl">
        <Skeleton className="h-3 w-32 bg-white/10" />
        <Skeleton className="mt-3 h-9 w-48 bg-white/10" />

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex items-center gap-5">
            <Skeleton className="size-20 shrink-0 rounded-2xl bg-white/10" />
            <div className="space-y-2">
              <Skeleton className="h-7 w-56 max-w-full bg-white/10" />
              <Skeleton className="h-4 w-40 max-w-full bg-white/10" />
              <Skeleton className="h-6 w-24 rounded-full bg-white/10" />
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Skeleton className="h-16 rounded-2xl bg-white/10" />
            <Skeleton className="h-16 rounded-2xl bg-white/10" />
            <Skeleton className="h-16 rounded-2xl bg-white/10" />
          </div>
        </div>
      </div>

      <span className="sr-only">Загрузка профиля…</span>
    </main>
  );
}
