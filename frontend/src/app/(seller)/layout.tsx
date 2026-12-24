import SellerHeader from "@/components/ui/seller/SellerHeader";
import {
  AutoBreadcrumbs,
  BreadcrumbsProvider,
} from "@/components/ui/auto-breadcrumbs";
import { requireRole } from "@/lib/guard";

const sellerBreadcrumbRoot = {
  label: "Панель продавца",
  href: "/seller",
};

export default async function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRole(["SELLER", "ADMIN"], "/seller");

  return (
    <main>
      <SellerHeader />
      <BreadcrumbsProvider>
        <div className="mx-auto max-w-screen-2xl">
          <AutoBreadcrumbs
            className="px-5 pt-5 lg:px-8"
            root={sellerBreadcrumbRoot}
          />
          {children}
        </div>
      </BreadcrumbsProvider>
    </main>
  );
}
