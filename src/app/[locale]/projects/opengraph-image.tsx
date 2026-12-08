import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { ogMessages, ogSize, renderOgImage } from "@/lib/og";
import { siteConfig } from "@/lib/site";

type Params = { locale: string };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateImageMetadata({ params }: { params: Promise<Params> | Params }) {
  const { locale } = await params;
  return [
    {
      id: "default",
      alt: `${ogMessages(locale).ProjectsPage.title} — ${siteConfig.name}`,
      size: ogSize,
      contentType: "image/png",
    },
  ];
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  const footer = await getTranslations({ locale, namespace: "Footer" });
  return renderOgImage({
    eyebrow: siteConfig.name,
    title: t("title"),
    subtitle: t("metaDescription"),
    footer: footer("signature"),
  });
}
