"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type NavLinkProps = {
  sectionId: string;
  label: string;
  active: boolean;
  onNavigate?: () => void;
  className?: string;
};

/** Link to a home-page section; works from any route. */
export function NavLink({ sectionId, label, active, onNavigate, className }: NavLinkProps) {
  return (
    <Link
      href={{ pathname: "/", hash: sectionId }}
      onClick={onNavigate}
      aria-current={active ? "location" : undefined}
      className={cn(
        "transition-colors duration-200",
        active ? "text-foreground" : "text-muted hover:text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}
