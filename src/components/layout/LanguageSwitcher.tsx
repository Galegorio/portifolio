"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** PT / EN segmented switch. Keeps the current route; next-intl persists the choice in a cookie. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("Language");
  const pathname = usePathname();
  const current = useLocale();

  return (
    <nav aria-label={t("label")} className={cn("flex items-center font-mono text-xs", className)}>
      {routing.locales.map((locale, i) => {
        const isCurrent = locale === current;
        return (
          <span key={locale} className="flex items-center">
            {i > 0 ? (
              <span aria-hidden="true" className="px-1 text-border-strong">
                /
              </span>
            ) : null}
            {isCurrent ? (
              <span aria-current="true" className="px-1 py-2 text-foreground uppercase">
                <span className="sr-only">{t(locale)}: </span>
                {locale}
              </span>
            ) : (
              <Link
                href={pathname}
                locale={locale}
                className="rounded px-1 py-2 text-muted uppercase transition-colors duration-200 hover:text-foreground"
              >
                <span lang={locale === "pt" ? "pt-BR" : locale}>{locale}</span>
                {/* Visible code stays in the accessible name (WCAG 2.5.3 Label in Name). */}
                <span className="sr-only"> — {t("switchTo", { language: t(locale) })}</span>
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
