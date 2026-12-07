import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Base surface: thin border, card radius and soft depth. */
export function Card({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("rounded-card border-border bg-surface shadow-surface border", className)}
      {...props}
    />
  );
}
