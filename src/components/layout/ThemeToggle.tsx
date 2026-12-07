"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";

/**
 * Icons and labels switch through the `dark:` variant (CSS), so the server render
 * always matches the client and nothing flashes before hydration.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("Theme");
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "rounded-button text-muted relative inline-flex size-9 items-center justify-center",
        "hover:bg-foreground/5 hover:text-foreground transition-colors duration-200",
        className,
      )}
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" strokeWidth={1.5} />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" strokeWidth={1.5} />
      <span className="sr-only dark:hidden">{t("toDark")}</span>
      <span className="sr-only hidden dark:inline">{t("toLight")}</span>
    </button>
  );
}
