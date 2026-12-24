import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function CartPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-neutral-50 px-4 py-16 text-neutral-950">
      <div className="w-full max-w-lg rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-neutral-100">
          <ShoppingBag
            className="size-8 text-neutral-400"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <h1 className="mt-6 text-2xl font-semibold tracking-tight">
          Корзина пока пуста
        </h1>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Добавляйте понравившиеся товары в корзину, чтобы оформить заказ.
        </p>

        <Link
          href="/catalog"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Перейти в каталог
        </Link>
      </div>
    </main>
  );
}
