import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { ogMessages, ogSize, renderOgImage } from "@/lib/og";

type Params = { params: Promise<{ locale: string }> | { locale: string } };

export async function generateImageMetadata({ params }: Params) {
  const { locale } = await params;
  return [
    {
      id: "default",
      alt: ogMessages(locale).Metadata.title,
      size: ogSize,
      contentType: "image/png",
    },
  ];
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const hero = await getTranslations({ locale: locale as Locale, namespace: "Hero" });
  const footer = await getTranslations({ locale: locale as Locale, namespace: "Footer" });
  return renderOgImage({
    eyebrow: hero("focus"),
    title: "Lailson Rodrigues",
    subtitle: `${hero("role")} ${hero("intro").split(". ")[0]}.`,
    footer: footer("signature"),
  });
}
