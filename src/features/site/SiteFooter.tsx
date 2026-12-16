import { getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/Icon";
import { livePortfolioUrl, site } from "@/lib/site";
import { LocaleSwitch } from "./LocaleSwitch";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  return (
    <footer className="bg-bg pt-24 pb-10">
      <div className="page-container flex flex-col gap-14">
        <p
          aria-hidden="true"
          className="text-[clamp(2.75rem,8.5vw,7.625rem)] leading-[0.95] font-medium tracking-[-0.045em] text-text"
        >
          {site.name}
        </p>
        <p className="max-w-[48rem] text-small text-text-2">
          {t("showcase")}{" "}
          <a
            href={livePortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-text underline decoration-line-strong underline-offset-[0.25em] hover:decoration-text"
          >
            {t("livePortfolio")}
          </a>
        </p>
        <div className="flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-small text-text-3">{t("rights")}</p>
          <div className="flex items-center gap-4">
            <LocaleSwitch size="long" />
            <a
              href="#top"
              className="group inline-flex min-h-11 items-center gap-2 text-small font-medium text-text"
            >
              {t("backToTop")}
              <Icon
                name="arrowUp"
                size={16}
                className="transition-transform duration-(--dur-fast) group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
