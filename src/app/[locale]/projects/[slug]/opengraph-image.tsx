import { getTranslations } from "next-intl/server";
import { featuredProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { ogSize, renderOgImage } from "@/lib/og";
import { siteConfig } from "@/lib/site";

type Params = { locale: string; slug: string };

function find(slug: string) {
  return featuredProjects.find((p) => p.slug === slug);
}

export async function generateImageMetadata({ params }: { params: Promise<Params> | Params }) {
  const { slug } = await params;
  const project = find(slug);
  return [
    {
      id: "default",
      alt: `${project?.title ?? siteConfig.name} — ${siteConfig.name}`,
      size: ogSize,
      contentType: "image/png",
    },
  ];
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const project = find(slug);
  const l = locale as Locale;
  const footer = await getTranslations({ locale: l, namespace: "Footer" });
  return renderOgImage({
    eyebrow: project?.category[l] ?? "",
    title: project?.title ?? siteConfig.name,
    subtitle: project?.summary[l] ?? "",
    footer: footer("signature"),
  });
}
