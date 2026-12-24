import Link from "next/link";
import { LogIn, LogOut, UserRound } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { getSession } from "@/lib/dal";

const menuButtonClassName =
  "w-full cursor-pointer text-base text-sidebar-foreground";

export async function SidebarAccount() {
  const user = await getSession();

  return (
    <SidebarMenu>
      {user ? (
        <>
          <SidebarMenuItem>
            <Link href="/profile" className="block cursor-pointer">
              <SidebarMenuButton className={menuButtonClassName}>
                <UserRound className="size-5 shrink-0" />
                <span className="truncate">
                  {user.name?.trim() || user.email}
                </span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <LogoutButton className="flex w-full cursor-pointer items-center gap-2 rounded-md p-2 text-base text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              <LogOut className="size-5 shrink-0" />
              <span>Выйти</span>
            </LogoutButton>
          </SidebarMenuItem>
        </>
      ) : (
        <SidebarMenuItem>
          <Link href="/auth/sign-in" className="block cursor-pointer">
            <SidebarMenuButton className={menuButtonClassName}>
              <LogIn className="size-5 shrink-0" />
              <span>Войти в аккаунт</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      )}
    </SidebarMenu>
  );
}

export function SidebarAccountSkeleton() {
  return (
    <div
      role="status"
      aria-label="Загрузка данных аккаунта"
      className="space-y-2 px-2"
    >
      <div className="h-9 animate-pulse rounded-md bg-neutral-200" />
      <div className="h-9 animate-pulse rounded-md bg-neutral-200" />
    </div>
  );
}
