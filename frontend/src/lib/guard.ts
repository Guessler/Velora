import "server-only";

import { redirect } from "next/navigation";

import { getSession, type AuthUser } from "./dal";
import { getSignInPath } from "./redirects";

export type UserRole = AuthUser["role"];

/**
 * Проверяет сессию и роль пользователя.
 *
 * Роль берётся из `/user/me`, а не из JWT: так источник правды один,
 * а просроченный токен не считается валидной сессией.
 */
export async function requireRole(
  allowedRoles: UserRole[],
  next = "/",
): Promise<AuthUser> {
  const user = await getSession();

  if (!user) {
    redirect(getSignInPath(next));
  }

  if (!allowedRoles.includes(user.role)) {
    redirect("/403");
  }

  return user;
}
