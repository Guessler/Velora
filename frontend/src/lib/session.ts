import "server-only";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

const ACCESS_COOKIE = "access_token";
const REFRESH_COOKIE = "refresh_token";
const REFRESH_MAX_AGE = 30 * 24 * 60 * 60;

// Набор из доков: HttpOnly + Secure + SameSite + Max-Age + Path.
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

// Только серверная переменная: NEXT_PUBLIC_* попадает в клиентский бандл,
// а это секрет подписи access-токена.
const secretKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

export async function createSession(tokens: AuthTokens) {
  const store = await cookies();

  store.set(ACCESS_COOKIE, tokens.accessToken, {
    ...cookieOptions,
    maxAge: tokens.expiresIn,
  });

  store.set(REFRESH_COOKIE, tokens.refreshToken, {
    ...cookieOptions,
    maxAge: REFRESH_MAX_AGE,
  });
}

export async function deleteSession() {
  const store = await cookies();

  store.delete({ name: ACCESS_COOKIE, path: "/" });
  store.delete({ name: REFRESH_COOKIE, path: "/" });
}

export async function getRefreshToken() {
  return (await cookies()).get(REFRESH_COOKIE)?.value;
}

export async function getCookieHeader() {
  return (await cookies()).toString();
}

export async function decrypt(session: string | undefined = '') {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    })
    return payload
  } catch (error) {
    console.log('Failed to verify session')
  }
}
