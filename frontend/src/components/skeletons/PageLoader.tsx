import { cn } from "cn";

import { Loader } from "@/components/ui/loader";

type PageLoaderProps = {
  className?: string;
  label?: string;
};

export function PageLoader({
  className,
  label = "Загрузка…",
}: PageLoaderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[60vh] w-full items-center justify-center",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-3">
        <Loader className="size-9" label={label} />
        <p className="text-sm text-neutral-500" aria-hidden="true">
          {label}
        </p>
      </div>
    </div>
  );
}
