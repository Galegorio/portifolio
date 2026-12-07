import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles } from "@/data/principles";
import { timeline } from "@/data/timeline";

export function About() {
  const t = useTranslations("About");
  const locale = useLocale();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container className="flex flex-col gap-16 md:gap-20">
        <SectionHeading
          id="about-title"
          index="01"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div
            data-reveal
            className="flex flex-col gap-5 text-lg leading-relaxed text-pretty lg:col-span-7"
          >
            <p>{t("p1")}</p>
            <p className="text-muted">{t("p2")}</p>
            <p className="text-muted">{t("p3")}</p>
          </div>

          <div
            data-reveal
            className="lg:col-span-5 lg:pl-8"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <h3 className="mb-6 font-mono text-xs tracking-[0.16em] text-muted uppercase">
              {t("timelineTitle")}
            </h3>
            <ol className="flex flex-col">
              {timeline.map((item) => (
                <li
                  key={`${item.place}-${item.period}`}
                  className="relative flex flex-col gap-1 border-l border-border py-4 pl-6 first:pt-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[1.4rem] -left-[3px] size-[5px] rounded-full bg-border-strong in-[li:first-child]:top-1.5"
                  />
                  <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted">
                    <span>{item.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(item.kind)}</span>
                    {item.status ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-foreground/80">{item.status[locale]}</span>
                      </>
                    ) : null}
                  </p>
                  <p className="font-medium">{item.title[locale]}</p>
                  <p className="text-sm text-muted">{item.place}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div data-reveal className="flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
              {t("philosophyLabel")}
            </p>
            <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em]">
              {t("philosophyTitle")}
            </h3>
            <p className="max-w-[60ch] text-muted">{t("philosophyIntro")}</p>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, i) => (
              <li
                key={principle.title.en}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                className="flex flex-col gap-3 bg-background p-6"
              >
                <span className="font-mono text-xs text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-lg font-medium tracking-[-0.02em]">{principle.title[locale]}</p>
                <p className="text-sm text-muted">{principle.description[locale]}</p>
                <div className="mt-auto flex flex-col gap-1 border-t border-border pt-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    {t("inPractice")}
                  </span>
                  <p className="text-sm text-foreground/85">{principle.evidence[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
