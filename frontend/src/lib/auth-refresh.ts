const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL ?? "http://localhost:3100";

const REFRESH_TIMEOUT_MS = 3_000;
const DEFAULT_ACCESS_TTL = 15 * 60;

export type RefreshedTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

/**
 * `invalid` — refresh-токен мёртв (401/403), сессию нужно чистить.
 * `error` — сеть, таймаут или 5xx, сессию трогать нельзя.
 */
export type RefreshResult = RefreshedTokens | "invalid" | "error";

/** Один HTTP-вызов auth-service. Общий для proxy и server action. */
export async function requestRefresh(
  refreshToken: string,
): Promise<RefreshResult> {
  try {
    const response = await fetch(`${AUTH_SERVICE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(REFRESH_TIMEOUT_MS),
    });

    if (response.status === 401 || response.status === 403) {
      return "invalid";
    }

    if (!response.ok) {
      return "error";
    }

    const data = await response.json();

    if (!data?.accessToken || !data.refreshToken) {
      return "error";
    }

    return {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      expiresIn:
        typeof data.expiresIn === "number" && data.expiresIn > 0
          ? data.expiresIn
          : DEFAULT_ACCESS_TTL,
    };
  } catch {
    return "error";
  }
}
