import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Small mono label for technologies and categories. Use sparingly. */
export function Badge({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "border-border text-muted inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs",
        className,
      )}
      {...props}
    />
  );
}
