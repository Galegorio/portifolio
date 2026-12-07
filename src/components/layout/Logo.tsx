import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Provisional typographic logo ("lr."). Not the final identity. */
export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("Nav");

  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={t("home")}
      className="text-foreground text-lg font-semibold tracking-[-0.04em] transition-opacity duration-200 hover:opacity-70"
    >
      lr<span className="text-muted">.</span>
    </Link>
  );
}
