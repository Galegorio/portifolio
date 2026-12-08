import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/case-study/PageHeader";
import { Section } from "@/components/case-study/Section";
import { Prose, TitledList } from "@/components/case-study/blocks";
import { ProjectIllustration } from "@/components/illustrations/ProjectIllustration";
import { Container } from "@/components/ui/Container";
import { labStudies } from "@/data/lab-studies";
import { labProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates, pageOpenGraph } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return labProjects.map((p) => ({ slug: p.slug }));
}

function findExperiment(slug: string) {
  const project = labProjects.find((p) => p.slug === slug);
  const study = labStudies[slug];
  return project && study ? { project, study } : null;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/lab/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = findExperiment(slug);
  if (!found) return {};
  const l = locale as Locale;
  return {
    title: found.project.title,
    description: found.project.summary[l],
    alternates: localizedAlternates(l, `/lab/${slug}`),
    openGraph: pageOpenGraph(
      l,
      `/lab/${slug}`,
      `${found.project.title} — ${siteConfig.name}`,
      found.project.summary[l],
    ),
  };
}

export default async function ExperimentPage({ params }: PageProps<"/[locale]/lab/[slug]">) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const found = findExperiment(slug);
  if (!found) notFound();
  const { project, study } = found;
  const t = await getTranslations({ locale, namespace: "CaseStudy" });

  let index = 0;

  return (
    <article>
      <PageHeader
        back={{ href: "/lab", label: t("backLab") }}
        eyebrow={<span>{project.category[locale]}</span>}
        title={project.title}
        lead={project.summary[locale]}
        meta={[
          {
            label: t("technology"),
            value: <span className="font-mono text-xs">{project.stack.join(" · ")}</span>,
          },
        ]}
        repository={project.repository}
        repositoryCta={t("viewRepository")}
      />

      <div className="border-t border-border">
        <Container className="flex flex-col gap-16 py-16 md:py-20">
          {study.demo ? (
            <Section id="demo" index={++index} title={t("demo")}>
              <div className="overflow-hidden rounded-card border border-border bg-black shadow-surface">
                <iframe
                  src={study.demo.src}
                  title={study.demo.title[locale]}
                  sandbox="allow-scripts"
                  loading="lazy"
                  className="block aspect-[4/3] max-h-[78svh] min-h-[420px] w-full sm:aspect-video"
                />
              </div>
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {study.note ? <p className="text-sm text-muted">{study.note[locale]}</p> : null}
                <a
                  href={study.demo.src}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t("openDemo")}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
                </a>
              </div>
            </Section>
          ) : (
            <div className="flex items-center justify-center rounded-card border border-border bg-foreground/[0.015] p-16">
              <ProjectIllustration kind={project.illustration} />
            </div>
          )}

          <div className="grid gap-16 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col gap-16 lg:col-span-8">
              <Section id="about" index={++index} title={t("about")}>
                <Prose strong>{study.about[locale]}</Prose>
              </Section>
              <Section id="how" index={++index} title={t("highlights")}>
                <TitledList
                  items={study.highlights.map((h) => ({
                    title: h.title[locale],
                    body: h.body[locale],
                  }))}
                />
              </Section>
            </div>
            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-6 shadow-surface lg:sticky lg:top-[calc(var(--spacing-nav)+2rem)]">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  {t("technology")}
                </p>
                <p className="text-pretty">{study.techDetail[locale]}</p>
              </div>
            </aside>
          </div>
        </Container>
      </div>
    </article>
  );
}
