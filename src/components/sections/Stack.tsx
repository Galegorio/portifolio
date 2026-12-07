import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { practices, stackTiers } from "@/data/stack";
import { cn } from "@/lib/cn";

const tierStyle = {
  core: "text-[clamp(1.5rem,3.2vw,2.25rem)] font-medium tracking-[-0.03em] text-foreground",
  additional: "text-lg text-foreground/90",
  learning: "text-lg text-muted",
} as const;

function TierHeader({ index, title, hint }: { index: string; title: string; hint: string }) {
  return (
    <div className="mb-5 flex flex-col gap-1">
      <h3 className="font-mono text-xs tracking-[0.16em] uppercase">
        <span className="text-muted">{index} — </span>
        {title}
      </h3>
      <p className="text-sm text-muted">{hint}</p>
    </div>
  );
}

export function Stack() {
  const t = useTranslations("Stack");
  const locale = useLocale();
  const [core, additional, learning] = stackTiers;

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container className="flex flex-col gap-16">
        <SectionHeading
          id="stack-title"
          index="02"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />

        <div data-reveal>
          <TierHeader index="01" title={t("core")} hint={t("coreHint")} />
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {core.items.map((item) => (
              <li key={item} className={tierStyle.core}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="grid gap-12 border-t border-border pt-12 md:grid-cols-2">
          {[
            { tier: additional, index: "02" },
            { tier: learning, index: "03" },
          ].map(({ tier, index }) => (
            <div key={tier.id}>
              <TierHeader index={index} title={t(tier.id)} hint={t(`${tier.id}Hint`)} />
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {tier.items.map((item) => (
                  <li key={item} className={cn("flex items-center gap-2", tierStyle[tier.id])}>
                    {tier.id === "learning" ? (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full border border-muted"
                      />
                    ) : null}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div data-reveal className="border-t border-border pt-12">
          <div className="mb-6 flex flex-col gap-1">
            <h3 className="font-mono text-xs tracking-[0.16em] uppercase">
              <span className="text-muted">04 — </span>
              {t("practices")}
            </h3>
            <p className="text-sm text-muted">{t("practicesHint")}</p>
          </div>
          <dl className="grid gap-x-12 md:grid-cols-2">
            {practices.map((practice) => (
              <div
                key={practice.name.en}
                className="flex items-baseline justify-between gap-6 border-b border-border py-4"
              >
                <dt className="font-medium">{practice.name[locale]}</dt>
                <dd className="text-right font-mono text-xs text-muted">
                  {practice.where[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
