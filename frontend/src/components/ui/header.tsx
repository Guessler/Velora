import Link from "next/link";
import { Heart, LogOut, Search, ShoppingBag, UserRound } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { getSession } from "@/lib/dal";
import { Input } from "./input";
import { SidebarMenuButton } from "./sidebar-menu-button";

const actionClassName =
  "flex flex-col items-center text-neutral-700 transition hover:text-black";

export default async function Header() {
  const user = await getSession();

  return (
    <header className="relative z-40 w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:h-24 lg:flex-nowrap lg:gap-10 lg:py-0">
        <div className="flex w-full shrink-0 items-center justify-between gap-3 sm:w-auto">
          <Link
            href="/catalog"
            className="shrink-0 text-xl font-bold tracking-[0.2em] text-black sm:text-2xl"
          >
            VELORA
          </Link>

          <SidebarMenuButton />
        </div>

        <div className="relative order-3 w-full lg:order-none lg:max-w-5xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
          <Input
            placeholder="Найти на Velora"
            className="h-11 w-full rounded-full border-neutral-200 bg-neutral-50 pl-12 text-sm shadow-none focus-visible:ring-black sm:h-12 sm:text-base"
          />
        </div>

        <div className="hidden shrink-0 items-center gap-4 sm:flex sm:gap-6 lg:gap-7">
          {user ? (
            <>
              <Link href="/profile" className={actionClassName}>
                <UserRound
                  size={26}
                  strokeWidth={1.7}
                  className="sm:size-[30px]"
                />
                <span className="hidden text-sm sm:block">Профиль</span>
              </Link>

              <Link href="/favourites" className={actionClassName}>
                <Heart size={26} strokeWidth={1.7} className="sm:size-[30px]" />
                <span className="hidden text-sm sm:block">Избранное</span>
              </Link>

              <Link href="/cart" className={actionClassName}>
                <ShoppingBag
                  size={26}
                  strokeWidth={1.7}
                  className="sm:size-[30px]"
                />
                <span className="hidden text-sm sm:block">Корзина</span>
              </Link>

              <LogoutButton className={actionClassName}>
                <LogOut
                  size={26}
                  strokeWidth={1.7}
                  className="sm:size-[30px]"
                />
                <span className="hidden text-sm sm:block">Выйти</span>
              </LogoutButton>
            </>
          ) : (
            <>
              <Link href="/auth/sign-in" className={actionClassName}>
                <UserRound
                  size={26}
                  strokeWidth={1.7}
                  className="sm:size-[30px]"
                />
                <span className="hidden text-sm sm:block">Войти</span>
              </Link>

              <Link href="/cart" className={actionClassName}>
                <ShoppingBag
                  size={26}
                  strokeWidth={1.7}
                  className="sm:size-[30px]"
                />
                <span className="hidden text-sm sm:block">Корзина</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
