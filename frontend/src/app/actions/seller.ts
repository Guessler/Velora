"use server";

import {
  SellerApplicationSchema,
  type SellerApplicationState,
} from "@/features/seller/seller-application.dto";
import { getCookieHeader } from "@/lib/session";

const CATALOG_SERVICE_URL =
  process.env.CATALOG_SERVICE_URL ?? "http://localhost:3101";

function getResponseMessage(data: unknown, fallback: string): string {
  if (data && typeof data === "object" && "message" in data) {
    const message = (data as { message?: string | string[] }).message;

    if (Array.isArray(message)) {
      return message.join(", ");
    }

    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return fallback;
}

export async function createSellerApplication(
  input: unknown,
): Promise<SellerApplicationState> {
  const parsed = SellerApplicationSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.flatten().fieldErrors,
      message: "Проверьте заполнение формы",
    };
  }

  const cookie = await getCookieHeader();

  if (!cookie) {
    return { ok: false, message: "Войдите в аккаунт, чтобы отправить заявку" };
  }

  try {
    const response = await fetch(`${CATALOG_SERVICE_URL}/seller/request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie,
      },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        message: getResponseMessage(data, "Не удалось отправить заявку"),
      };
    }

    if (!data?.id) {
      return { ok: false, message: "Некорректный ответ сервиса заявок" };
    }

    return { ok: true, id: data.id as string };
  } catch {
    return {
      ok: false,
      message: "Сервис заявок недоступен. Попробуйте позже.",
    };
  }
}
