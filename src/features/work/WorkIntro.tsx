import { getTranslations } from "next-intl/server";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { getCopy, projectOrder, projects } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

/** "Selected work": the title, and an index of every project that links to each case study. */
export async function WorkIntro({ locale }: { locale: Locale }) {
  const t = await getTranslations("work");
  const copy = getCopy(locale);

  return (
    <div className="page-container grid gap-12 pt-(--section-gap) pb-16 lg:grid-cols-12 lg:gap-x-6 lg:pb-24">
      <div className="reveal flex flex-col gap-5 lg:col-span-6">
        <h2 id="work-title" className="text-display font-medium">
          {t("title")}
        </h2>
        <p className="max-w-[34rem] text-[clamp(1rem,1.25vw,1.125rem)] text-text-2">{t("intro")}</p>
      </div>
      <nav aria-label={t("indexLabel")} className="lg:col-span-6 lg:col-start-7 lg:pt-4">
        <ol className="flex flex-col border-t border-line" role="list">
          {projectOrder.map((slug, index) => {
            const project = copy.projects[slug];
            const status = project.chips[0];
            return (
              <li key={slug} className="border-b border-line">
                <Link
                  href={`/work/${slug}`}
                  className="group grid min-h-16 grid-cols-[2rem_1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1.1fr)_auto_auto]"
                >
                  <span className="text-caption text-text-3 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-[1.25rem] leading-tight font-medium tracking-[-0.01em] text-text transition-colors duration-(--dur-fast) group-hover:text-accent-text">
                    {projects[slug].name}
                  </span>
                  <span className="col-start-2 row-start-2 text-small text-text-3 sm:col-start-auto sm:row-start-auto">
                    {project.tagline}
                  </span>
                  {status ? <Chip {...status} className="max-md:hidden" /> : null}
                  <Icon
                    name="arrowRight"
                    className="col-start-3 row-span-2 row-start-1 text-text-3 transition-[translate,color] duration-(--dur-fast) group-hover:translate-x-1 group-hover:text-text sm:col-start-auto sm:row-span-1 rtl:-scale-x-100"
                  />
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
