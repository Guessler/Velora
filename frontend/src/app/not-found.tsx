import Link from "next/link";
import {
  ArrowLeft,
  CircleHelp,
  Package,
  Search,
  ShoppingBag,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-16 text-neutral-950">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-white shadow-sm ring-1 ring-neutral-200">
          <Package
            className="size-10 text-neutral-400"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Ошибка 404
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
          Страница не найдена
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-neutral-500">
          Возможно, страница была удалена, переименована или вы перешли по
          неверной ссылке.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/catalog"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            На главную
          </Link>

          <Link
            href="/information/support"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100"
          >
            <CircleHelp className="size-4" aria-hidden="true" />
            Помощь и поддержка
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-400">
          <span className="inline-flex items-center gap-2">
            <Search className="size-4" aria-hidden="true" />
            Проверьте адрес страницы
          </span>

          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="size-4" aria-hidden="true" />
            Или вернитесь к покупкам
          </span>
        </div>
      </div>
    </main>
  );
}
