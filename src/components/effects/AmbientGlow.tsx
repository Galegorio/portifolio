import { cn } from "@/lib/cn";

/** Static diffuse light from above. Decorative. */
export function AmbientGlow({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("ambient-glow absolute inset-0", className)} />;
}
