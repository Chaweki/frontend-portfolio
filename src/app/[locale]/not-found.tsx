import { getTranslations } from "next-intl/server";
import { ArrowLink } from "@/components/ui/ArrowLink";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="page-container flex min-h-[70svh] flex-col justify-center gap-6 py-24">
      <p className="text-caption text-text-3 tabular-nums">404</p>
      <h1 className="max-w-[16ch] text-display font-medium">{t("title")}</h1>
      <p className="max-w-[40rem] text-lead text-text-2">{t("body")}</p>
      <ArrowLink href="/">{t("home")}</ArrowLink>
    </section>
  );
}
