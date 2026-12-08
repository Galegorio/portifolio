import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { ogSize, renderOgImage } from "@/lib/og";
import { siteConfig } from "@/lib/site";

/*
 * Static exports instead of generateImageMetadata: at the [locale] root, Next.js 16.5 registers
 * this route without its [__metadata_id__] segment, so the og:image URL (…/opengraph-image/id)
 * fell through to [...rest] on Vercel and returned 404. The name works as alt in both languages.
 */
export const alt = siteConfig.name;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const hero = await getTranslations({ locale: locale as Locale, namespace: "Hero" });
  const footer = await getTranslations({ locale: locale as Locale, namespace: "Footer" });
  return renderOgImage({
    eyebrow: hero("focus"),
    title: siteConfig.name,
    subtitle: `${hero("role")} ${hero("intro").split(". ")[0]}.`,
    footer: footer("signature"),
  });
}
