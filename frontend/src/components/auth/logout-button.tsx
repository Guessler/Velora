"use client";

import {
  useTransition,
  type ComponentProps,
  type MouseEvent,
} from "react";
import { cn } from "cn";

import { logout } from "@/app/actions/auth";

export function LogoutButton({
  className,
  children,
  onClick,
  ...props
}: ComponentProps<"button">) {
  const [pending, startTransition] = useTransition();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    startTransition(() => {
      void logout();
    });
  };

  return (
    <button
      {...props}
      type="button"
      disabled={pending || props.disabled}
      onClick={handleClick}
      className={cn("disabled:cursor-not-allowed disabled:opacity-50", className)}
    >
      {children}
    </button>
  );
}
