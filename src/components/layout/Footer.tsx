import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

const year = new Date().getFullYear();

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-border border-t">
      <Container className="flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-xl font-medium tracking-[-0.02em]">{t("signature")}</p>
          <p className="text-muted text-sm">
            © {year} {profile.name} · {t("location")}
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <ul className="flex gap-6 text-sm">
            <li>
              <a
                href={profile.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-foreground transition-colors"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.links.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="text-muted hover:text-foreground transition-colors"
              >
                E-mail
              </a>
            </li>
          </ul>
          <p className="text-muted font-mono text-xs">
            <a href="#content" className="hover:text-foreground transition-colors">
              {t("backToTop")} ↑
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
