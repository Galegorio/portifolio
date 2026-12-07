import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "always",
  localeCookie: {
    // Persist the visitor's language choice between visits (1 year).
    maxAge: 60 * 60 * 24 * 365,
  },
});

export type Locale = (typeof routing.locales)[number];

/** BCP 47 tags used for <html lang>, Open Graph and hreflang. */
export const localeTags: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};
