import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <div className="pt-nav flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
      <p className="text-muted font-mono text-sm">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="text-muted">{t("description")}</p>
      <Link href="/" className="mt-2 underline underline-offset-4">
        {t("back")}
      </Link>
    </div>
  );
}
