const INTERNAL_ORIGIN = "http://velora.local";

/**
 * Возвращает только безопасный внутренний путь.
 * Защищает от open redirect и зацикливания на auth-страницах.
 */
export function getSafeRedirectPath(
  value: string | null | undefined,
  fallback = "/",
): string {
  if (typeof value !== "string") {
    return fallback;
  }

  const path = value.trim();

  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(path)
  ) {
    return fallback;
  }

  try {
    const url = new URL(path, INTERNAL_ORIGIN);

    if (url.origin !== INTERNAL_ORIGIN || url.pathname.startsWith("/auth/")) {
      return fallback;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

/** Добавляет параметры к безопасному внутреннему пути. */
export function appendSearchParams(
  path: string,
  params: Record<string, string>,
): string {
  const safePath = getSafeRedirectPath(path);
  const url = new URL(safePath, INTERNAL_ORIGIN);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  return `${url.pathname}${url.search}${url.hash}`;
}

/** Собирает URL auth-страницы с безопасным `next` и дополнительными параметрами. */
export function getAuthPath(
  pathname: "/auth/sign-in" | "/auth/sign-up",
  next = "/",
  params: Record<string, string> = {},
): string {
  const search = new URLSearchParams(params);
  const safeNext = getSafeRedirectPath(next);

  if (safeNext !== "/") {
    search.set("next", safeNext);
  }

  const query = search.toString();

  return query ? `${pathname}?${query}` : pathname;
}

/** Собирает URL страницы входа с безопасным `next` и дополнительными параметрами. */
export function getSignInPath(
  next = "/",
  params: Record<string, string> = {},
): string {
  return getAuthPath("/auth/sign-in", next, params);
}
