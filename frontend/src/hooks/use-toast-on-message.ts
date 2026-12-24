"use client";

import { useEffect, useRef } from "react";

/**
 * Показывает toast один раз для каждого нового сообщения server action.
 * Повторный рендер с тем же сообщением не создаёт дубль.
 */
export function useToastOnMessage(
  message: string | undefined,
  show: (message: string) => void,
) {
  const lastMessage = useRef<string | null>(null);

  useEffect(() => {
    if (!message) {
      lastMessage.current = null;
      return;
    }

    if (lastMessage.current === message) {
      return;
    }

    lastMessage.current = message;
    show(message);
  }, [message, show]);
}
