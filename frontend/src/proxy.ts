import { NextRequest, NextResponse } from "next/server";
import { decodeJwt } from "jose";
import { requestRefresh, type RefreshResult } from "@/lib/auth-refresh";
import { getSafeRedirectPath, getSignInPath } from "@/lib/redirects";

const ACCESS = "access_token";
const REFRESH = "refresh_token";
const REFRESH_MAX_AGE = 30 * 24 * 60 * 60;

const PROTECTED = ["/profile", "/seller", "/admin"];
const AUTH_PAGES = ["/auth/sign-in", "/auth/sign-up"];

const pending = new Map<string, Promise<RefreshResult>>();

const matches = (path: string, routes: string[]) =>
  routes.some((route) => path === route || path.startsWith(`${route}/`));

function isAccessValid(token: string | undefined): boolean {
  try {
    const { exp } = decodeJwt(token ?? "");

    return typeof exp === "number" && exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

const cookie = (maxAge: number) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});

function signIn(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const response = NextResponse.redirect(
    new URL(getSignInPath(`${pathname}${search}`), request.url),
  );

  response.cookies.set(ACCESS, "", cookie(0));
  response.cookies.set(REFRESH, "", cookie(0));

  return response;
}

function refreshToken(token: string): Promise<RefreshResult> {
  const existing = pending.get(token);

  if (existing) {
    return existing;
  }

  const task = requestRefresh(token).finally(() => pending.delete(token));

  pending.set(token, task);

  return task;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const access = request.cookies.get(ACCESS)?.value;
  const refresh = request.cookies.get(REFRESH)?.value;
  const authorized = isAccessValid(access);

  if (matches(pathname, AUTH_PAGES)) {
    if (!authorized) {
      return NextResponse.next();
    }

    const next = getSafeRedirectPath(request.nextUrl.searchParams.get("next"));

    return NextResponse.redirect(new URL(next, request.url));
  }

  if (!matches(pathname, PROTECTED) || authorized) {
    return NextResponse.next();
  }

  if (!refresh) {
    return signIn(request);
  }

  const result = await refreshToken(refresh);

  if (result === "invalid") {
    return signIn(request);
  }

  if (result === "error") {
    return NextResponse.next();
  }

  request.cookies.set(ACCESS, result.accessToken);
  request.cookies.set(REFRESH, result.refreshToken);

  const response = NextResponse.next({
    request: { headers: request.headers },
  });

  response.cookies.set(ACCESS, result.accessToken, cookie(result.expiresIn));
  response.cookies.set(REFRESH, result.refreshToken, cookie(REFRESH_MAX_AGE));

  return response;
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/seller/:path*",
    "/admin/:path*",
    "/auth/sign-in",
    "/auth/sign-up",
  ],
};
