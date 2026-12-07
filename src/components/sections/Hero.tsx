import { ArrowRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { AmbientGlow } from "@/components/effects/AmbientGlow";
import { GridBackground } from "@/components/effects/GridBackground";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("Hero");
  const home = useTranslations("Home");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-nav">
      <AmbientGlow className="-z-10" />
      <GridBackground className="-z-10" />

      <Container className="flex min-h-[88svh] flex-col justify-center gap-8 py-24">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.16em] text-muted uppercase">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-status" />
            {home("available")}
          </span>
          <span aria-hidden="true">·</span>
          <span>{home("location")}</span>
        </p>

        <h1
          id="hero-title"
          className="text-[clamp(2.75rem,8.5vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.045em]"
        >
          <span className="block">{t("name")}</span>
          <span className="block text-muted">{t("role")}</span>
        </h1>

        <div className="flex max-w-[58ch] flex-col gap-4">
          <p className="font-mono text-sm text-foreground/80">{t("focus")}</p>
          <p className="text-lg leading-relaxed text-pretty text-muted">{t("intro")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={{ pathname: "/", hash: "projects" }}
            className={buttonStyles({ className: "group" })}
          >
            {t("ctaProjects")}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>

          {profile.resume ? (
            <a href={profile.resume} download className={buttonStyles({ variant: "secondary" })}>
              {t("ctaResume")}
              <Download aria-hidden="true" strokeWidth={1.5} />
            </a>
          ) : (
            <button type="button" disabled className={buttonStyles({ variant: "secondary" })}>
              {t("ctaResume")}
              <span className="font-mono text-xs text-muted">· {t("resumeSoon")}</span>
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}
