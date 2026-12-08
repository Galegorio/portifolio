import { localeTags, routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

/** Canonical URL and hreflang alternates for a path shared by every locale (e.g. "/projects"). */
export function localizedAlternates(locale: Locale, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [localeTags[l], `/${l}${path}`])),
      "x-default": `/${routing.defaultLocale}${path}`,
    },
  };
}

const ogLocales: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

/**
 * Open Graph fields for a page. Next.js replaces `openGraph` per segment instead of merging,
 * so every page builds the full object through this helper. Images come from the
 * `opengraph-image` file conventions.
 */
export function pageOpenGraph(locale: Locale, path: string, title: string, description: string) {
  return {
    type: "website" as const,
    siteName: siteConfig.name,
    locale: ogLocales[locale],
    alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    url: `/${locale}${path}`,
    title,
    description,
  };
}
