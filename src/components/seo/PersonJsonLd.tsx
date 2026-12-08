import { useTranslations } from "next-intl";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

/**
 * schema.org Person for search engines. Public data only: no e-mail, phone or address.
 * `<` is escaped so the JSON can never close the script tag.
 */
export function PersonJsonLd({ locale }: { locale: Locale }) {
  const t = useTranslations("Hero");
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: t("role").replace(/\.$/, ""),
    url: `${siteConfig.url}/${locale}`,
    sameAs: [profile.links.github.url, profile.links.linkedin.url],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
