import Link from "next/link";
import { ArrowLeft, Ban, ShieldAlert, UserRound } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-neutral-50 px-4 py-16 text-neutral-950">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-white shadow-sm ring-1 ring-neutral-200">
          <Ban
            className="size-10 text-neutral-400"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Ошибка 403
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
          Доступ запрещён
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-neutral-500">
          У вашей учётной записи нет прав для просмотра этой страницы. Если это
          ошибка, войдите под другим аккаунтом или обратитесь в поддержку.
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
            href="/profile"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100"
          >
            <UserRound className="size-4" aria-hidden="true" />
            В личный кабинет
          </Link>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-sm text-neutral-400">
          <ShieldAlert className="size-4" aria-hidden="true" />
          Доступ проверяется по роли вашей учётной записи
        </p>
      </div>
    </main>
  );
}
