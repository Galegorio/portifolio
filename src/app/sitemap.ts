import type { MetadataRoute } from "next";
import { featuredProjects, labProjects } from "@/data/projects";
import { localeTags, routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

/** Every route in every locale, each entry listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.8 },
    { path: "/lab", priority: 0.6 },
    ...featuredProjects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.7 })),
    ...labProjects.map((p) => ({ path: `/lab/${p.slug}`, priority: 0.5 })),
  ];

  const url = (locale: string, path: string) => `${siteConfig.url}/${locale}${path}`;

  return paths.flatMap(({ path, priority }) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [localeTags[l], url(l, path)])),
      },
    })),
  );
}
