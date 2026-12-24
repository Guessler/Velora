import Link from "next/link";
import {
  CalendarDays,
  Mail,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { formatDate } from "@/helpers/date-formatter";
import { requireSession } from "@/lib/dal";

const ROLE_LABELS = {
  CUSTOMER: "Покупатель",
  SELLER: "Продавец",
  ADMIN: "Администратор",
} as const;

function getInitials(name: string | null, email: string) {
  const source = name?.trim() || email;
  const parts = source.split(/\s+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "V";
}

export default async function ProfilePage() {
  const user = await requireSession("/profile");
  const isSeller = user.role === "SELLER" || user.role === "ADMIN";

  return (
    <main className="min-h-[calc(100vh-6rem)] bg-neutral-950 px-4 py-12 text-white sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Личный кабинет
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Профиль
            </h1>
          </div>

          <LogoutButton className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white transition hover:bg-white/[0.09]">
            Выйти из аккаунта
          </LogoutButton>
        </div>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl font-semibold text-neutral-950">
              {getInitials(user.name, user.email)}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-2xl font-semibold tracking-tight">
                {user.name?.trim() || "Пользователь Velora"}
              </h2>
              <p className="mt-1 truncate text-white/50">{user.email}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/80">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                {ROLE_LABELS[user.role]}
              </span>
            </div>
          </div>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <Mail className="size-4 shrink-0 text-white/40" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-white/40">Почта</dt>
                <dd className="truncate text-sm text-white/90">{user.email}</dd>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <UserRound
                className="size-4 shrink-0 text-white/40"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="text-xs text-white/40">Имя</dt>
                <dd className="truncate text-sm text-white/90">
                  {user.name?.trim() || "Не указано"}
                </dd>
              </div>
            </div>

            {user.createdAt && (
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <CalendarDays
                  className="size-4 shrink-0 text-white/40"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs text-white/40">С нами с</dt>
                  <dd className="truncate text-sm text-white/90">
                    {formatDate(user.createdAt)}
                  </dd>
                </div>
              </div>
            )}
          </dl>
        </section>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {isSeller ? (
            <Link
              href="/seller"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-white/85"
            >
              <Store className="size-4" aria-hidden="true" />
              Панель продавца
            </Link>
          ) : (
            <Link
              href="/seller/request"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-white/85"
            >
              <Store className="size-4" aria-hidden="true" />
              Стать продавцом
            </Link>
          )}

          <Link
            href="/catalog"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-white transition hover:bg-white/[0.09]"
          >
            Вернуться в каталог
          </Link>
        </div>
      </div>
    </main>
  );
}
