import { localeTags, routing, type Locale } from "@/i18n/routing";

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
