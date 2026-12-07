import { ArrowUpRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function Contact() {
  const t = useTranslations("Contact");

  const external = [
    { name: "GitHub", ...profile.links.github },
    { name: "LinkedIn", ...profile.links.linkedin },
  ];

  const rowClass =
    "group relative flex items-center justify-between gap-4 border-b border-border py-5 transition-colors duration-200";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12">
        <div data-reveal className="flex flex-col gap-6 lg:col-span-6">
          <SectionHeading id="contact-title" index="05" label={t("label")} title={t("title")} />
          <p className="max-w-[48ch] text-lg leading-relaxed text-pretty text-muted">{t("p1")}</p>
          <p className="max-w-[48ch] text-muted">{t("p2")}</p>
        </div>

        <ul
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="flex flex-col self-end border-t border-border lg:col-span-6"
        >
          <li className={rowClass}>
            <a
              href={`mailto:${profile.email}`}
              className="flex min-w-0 flex-col gap-1 after:absolute after:inset-0"
            >
              <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                {t("email")}
              </span>
              <span className="truncate text-lg transition-colors group-hover:text-foreground">
                {profile.email}
              </span>
            </a>
            <span className="flex items-center gap-1">
              <CopyButton value={profile.email} label={t("copy")} copiedLabel={t("copied")} />
              <Mail aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
            </span>
          </li>

          {external.map((link) => (
            <li key={link.name} className={rowClass}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 flex-col gap-1 after:absolute after:inset-0"
              >
                <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                  {link.name}
                </span>
                <span className="truncate text-lg">{link.label}</span>
                <span className="sr-only">{t("opensInNewTab")}</span>
              </a>
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 text-muted transition-[color,transform] duration-200 group-hover:text-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </li>
          ))}

          <li className={rowClass}>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                {t("resume")}
              </span>
              <span className="text-lg text-muted">{t("resumeSoon")}</span>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
