"use client";

import toast from "react-hot-toast";
import { getErrorMessage } from "@/lib/errors";

export const notify = {
  success(message: string, description?: string) {
    toast.success(description ? `${message}: ${description}` : message);
  },

  error(message: string, error?: unknown) {
    const detail =
      error === undefined
        ? undefined
        : getErrorMessage(error, "Попробуйте ещё раз");

    toast.error(detail ? `${message}: ${detail}` : message);
  },
};
