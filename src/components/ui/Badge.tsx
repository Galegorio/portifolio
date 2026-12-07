import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Small mono label for technologies and categories. Use sparingly. */
export function Badge({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted",
        className,
      )}
      {...props}
    />
  );
}
