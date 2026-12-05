import { Loader2 } from "lucide-react";
import { cn } from "cn";

type LoaderProps = {
  className?: string;
  label?: string;
};

export function Loader({ className, label = "Загрузка" }: LoaderProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        "inline-flex items-center justify-center text-violet-600",
        className,
      )}
    >
      <Loader2 className="size-5 animate-spin" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
