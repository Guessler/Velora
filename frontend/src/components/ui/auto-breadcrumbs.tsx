"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/ui/breadcrumbs";

type RouteMeta = {
  label: string;
  href?: string;
};

const ROUTE_META: Record<string, RouteMeta> = {
  "/cart": { label: "Корзина", href: "/cart" },
  "/favourites": { label: "Избранное", href: "/favourites" },
  "/profile": { label: "Профиль", href: "/profile" },
  "/403": { label: "Доступ запрещён", href: "/403" },
  "/information": { label: "Информация" },
  "/information/about": { label: "О компании", href: "/information/about" },
  "/information/support": {
    label: "Поддержка",
    href: "/information/support",
  },
  "/catalog": { label: "Каталог", href: "/catalog" },
  "/product": { label: "Каталог", href: "/catalog" },
  "/seller": { label: "Панель продавца", href: "/seller" },
  "/seller/products": { label: "Товары", href: "/seller/products" },
  "/seller/products/create": {
    label: "Создание товара",
    href: "/seller/products/create",
  },
  "/seller/brands": { label: "Бренды" },
  "/seller/brands/create": {
    label: "Создание бренда",
    href: "/seller/brands/create",
  },
  "/seller/categories": { label: "Категории" },
  "/seller/categories/request": {
    label: "Заявка на категорию",
    href: "/seller/categories/request",
  },
};

/**
 * Paths whose parent segments do not reflect the actual page hierarchy.
 * For example, `/seller/request` is a store route, not a seller dashboard page.
 */
const ROUTE_TRAILS: Record<string, BreadcrumbItem[]> = {
  "/seller/request": [
    { label: "Главная", href: "/" },
    { label: "Стать продавцом" },
  ],
};

type BreadcrumbLabelsContextValue = {
  labels: Record<string, string>;
  setLabel: (path: string, label: string) => void;
  removeLabel: (path: string) => void;
};

const BreadcrumbLabelsContext =
  createContext<BreadcrumbLabelsContextValue | null>(null);

function normalizePath(pathname: string) {
  if (pathname.length <= 1) {
    return pathname;
  }

  return pathname.replace(/\/+$/, "");
}

function getFallbackLabel(path: string, segment: string) {
  if (path.startsWith("/product/")) {
    return "Товар";
  }

  if (path.startsWith("/profile/")) {
    return "Пользователь";
  }

  return decodeURIComponent(segment);
}

function buildBreadcrumbs(
  pathname: string,
  labels: Record<string, string>,
  root: BreadcrumbItem,
): BreadcrumbItem[] {
  const rootPath = root.href ?? "/";

  if (pathname === "/" || pathname === rootPath) {
    return [];
  }

  const exactTrail = ROUTE_TRAILS[pathname];

  if (exactTrail) {
    return exactTrail;
  }

  const rootSegments = rootPath.split("/").filter(Boolean);
  const segments = pathname.split("/").filter(Boolean);
  const items: BreadcrumbItem[] = [root];
  let path = "";

  segments.forEach((segment, index) => {
    path += `/${segment}`;

    if (index < rootSegments.length && rootSegments[index] === segment) {
      return;
    }

    const isLast = index === segments.length - 1;
    const meta = ROUTE_META[path];

    items.push({
      label: labels[path] ?? meta?.label ?? getFallbackLabel(path, segment),
      href: isLast ? undefined : meta?.href,
    });
  });

  return items;
}

export function BreadcrumbsProvider({ children }: { children: ReactNode }) {
  const [labels, setLabels] = useState<Record<string, string>>({});

  const setLabel = useCallback((path: string, label: string) => {
    setLabels((current) =>
      current[path] === label ? current : { ...current, [path]: label },
    );
  }, []);

  const removeLabel = useCallback((path: string) => {
    setLabels((current) => {
      if (!(path in current)) {
        return current;
      }

      const next = { ...current };
      delete next[path];
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ labels, setLabel, removeLabel }),
    [labels, setLabel, removeLabel],
  );

  return (
    <BreadcrumbLabelsContext.Provider value={value}>
      {children}
    </BreadcrumbLabelsContext.Provider>
  );
}

/**
 * Replaces the last breadcrumb label for the current route.
 * Useful for dynamic pages such as a product page where the title comes from data.
 */
export function useBreadcrumbLabel(label: string | null | undefined) {
  const pathname = usePathname();
  const context = useContext(BreadcrumbLabelsContext);
  const setLabel = context?.setLabel;
  const removeLabel = context?.removeLabel;

  useEffect(() => {
    if (!setLabel || !removeLabel || !label?.trim()) {
      return;
    }

    const path = normalizePath(pathname);
    setLabel(path, label);

    return () => removeLabel(path);
  }, [setLabel, removeLabel, pathname, label]);
}

type AutoBreadcrumbsProps = {
  className?: string;
  root?: BreadcrumbItem;
};

const DEFAULT_ROOT: BreadcrumbItem = { label: "Главная", href: "/" };

export function AutoBreadcrumbs({
  className,
  root = DEFAULT_ROOT,
}: AutoBreadcrumbsProps) {
  const pathname = usePathname();
  const context = useContext(BreadcrumbLabelsContext);
  const labels = context?.labels;

  const items = useMemo(
    () => buildBreadcrumbs(normalizePath(pathname), labels ?? {}, root),
    [pathname, labels, root],
  );

  return <Breadcrumbs items={items} className={className} />;
}
