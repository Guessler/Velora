import { Suspense } from "react";
import Header from "@/components/ui/header";
import { SidebarBackdrop } from "@/components/ui/sidebar-backdrop";
import AppSidebar from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { HeaderSkeleton } from "@/components/skeletons/HeaderSkeleton";
import {
  AutoBreadcrumbs,
  BreadcrumbsProvider,
} from "@/components/ui/auto-breadcrumbs";
import {
  SidebarAccount,
  SidebarAccountSkeleton,
} from "@/components/sidebar-account";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="flex flex-col" defaultOpen={false}>
      <Suspense fallback={<HeaderSkeleton />}>
        <Header />
      </Suspense>
      <SidebarBackdrop />
      <AppSidebar
        account={
          <Suspense fallback={<SidebarAccountSkeleton />}>
            <SidebarAccount />
          </Suspense>
        }
      />
      <BreadcrumbsProvider>
        <AutoBreadcrumbs className="mx-auto w-full max-w-screen-2xl px-4 pt-4 sm:px-6 lg:px-8" />
        {children}
      </BreadcrumbsProvider>
    </SidebarProvider>
  );
}
