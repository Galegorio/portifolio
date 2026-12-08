"use client";

import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/**
 * PT / EN segmented switch. Keeps the current route; the proxy persists the choice in a cookie.
 *
 * A plain <a> (full navigation) on purpose: `[locale]/layout.tsx` is the root layout, and
 * swapping root layouts on the client re-mounts next-themes, which then renders its inline
 * <script> on the client (React warns about it). A full load also resets <html lang> cleanly.
 */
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
              <a
                href={getPathname({ href: pathname, locale })}
                hrefLang={locale === "pt" ? "pt-BR" : locale}
                className="rounded px-1 py-2 text-muted uppercase transition-colors duration-200 hover:text-foreground"
              >
                <span lang={locale === "pt" ? "pt-BR" : locale}>{locale}</span>
                {/* Visible code stays in the accessible name (WCAG 2.5.3 Label in Name). */}
                <span className="sr-only"> — {t("switchTo", { language: t(locale) })}</span>
              </a>
            )}
          </span>
        );
      })}
    </nav>
  );
}
