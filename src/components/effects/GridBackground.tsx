import { cn } from "@/lib/cn";

/** Geometric grid revealed only where the ambient light falls. Decorative. */
export function GridBackground({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("grid-background absolute inset-0", className)} />;
}
