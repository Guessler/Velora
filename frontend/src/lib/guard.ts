import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decrypt } from "./session";

export type UserRole = "CUSTOMER" | "ADMIN" | "SELLER";

export async function requireRole(allowedRoles: UserRole[]) {
  const store = await cookies();
  const token = store.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const payload = await decrypt(token);

  if (!payload) {
    redirect("/login");
  }

  const role = payload.role as UserRole;

  if (!allowedRoles.includes(role)) {
    redirect("/403");
  }

  return payload;
}