import { Skeleton } from "@/components/ui/skeleton";

export function ProfileSkeleton() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Загрузка профиля"
      className="min-h-screen bg-neutral-950 px-6 py-16 text-white"
    >
      <div className="mx-auto w-full max-w-3xl">
        <Skeleton className="h-9 w-64 max-w-full bg-white/10" />
        <Skeleton className="mt-3 h-5 w-48 max-w-full bg-white/10" />
        <Skeleton className="mt-2 h-4 w-32 bg-white/10" />
      </div>

      <span className="sr-only">Загрузка профиля…</span>
    </main>
  );
}
