"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { authToasts } from "./auth";

const FLASH_TOASTS = {
  registered: authToasts.registered,
  signedIn: authToasts.signedIn,
  signedOut: authToasts.signedOut,
} satisfies Record<string, () => void>;

type FlashKey = keyof typeof FLASH_TOASTS;

/**
 * Показывает toast из flash-параметров URL и убирает их из адреса.
 * Нужен для server actions, которые завершаются редиректом.
 */
export function RouteToasts() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const lastSearch = useRef<string | null>(null);

  useEffect(() => {
    const search = searchParams.toString();

    // Защита от повторного показа в Strict Mode и при перерендере.
    if (lastSearch.current === search) {
      return;
    }

    lastSearch.current = search;

    const keys = (Object.keys(FLASH_TOASTS) as FlashKey[]).filter(
      (key) => searchParams.get(key) === "1",
    );

    if (keys.length === 0) {
      return;
    }

    keys.forEach((key) => FLASH_TOASTS[key]());

    const params = new URLSearchParams(search);
    keys.forEach((key) => params.delete(key));

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [pathname, router, searchParams]);

  return null;
}
