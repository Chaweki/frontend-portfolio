import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/Icon";
import { getCopy, projects } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

/**
 * "How I work": six principles, each traced to the case studies where it
 * shows (V7 design). From 1024 px, an index stays in view and
 * marks the principle crossing the middle of the screen; that marking is a
 * CSS scroll-driven animation (globals.css, "How I work"), so the section
 * needs no JavaScript and reads the same without it.
 */
export async function HowIWork({ locale }: { locale: Locale }) {
  const t = await getTranslations("howIWork");
  const { howIWork } = getCopy(locale);
  const anchor = (number: string) => `principle-${number}`;
  // Each principle names a view timeline; its index item follows that timeline.
  const timeline = (number: string) => ({ "--hiw-timeline": `--hiw-${number}` }) as CSSProperties;

  return (
    <section id="how-i-work" aria-labelledby="how-i-work-title" className="hiw page-container pt-(--section-gap)">
      <div className="reveal flex flex-col gap-6">
        <h2 id="how-i-work-title" className="text-h2 font-medium">
          {t("title")}
        </h2>
        <p className="max-w-[40rem] text-[clamp(1rem,1.25vw,1.125rem)] text-text-2">{howIWork.intro}</p>
      </div>

      <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-6 lg:grid-cols-12">
        <nav aria-label={t("index")} className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)] flex flex-col gap-4">
            <p aria-hidden="true" className="text-caption text-text-3">
              {t("index")}
            </p>
            <ol className="border-s border-line" role="list">
              {howIWork.principles.map((principle) => (
                <li key={principle.number}>
                  <a
                    href={`#${anchor(principle.number)}`}
                    style={timeline(principle.number)}
                    className="hiw-index-item -ms-px flex gap-3 border-s-2 border-transparent py-2.5 ps-4 text-small text-text-2 transition-colors duration-(--dur-fast) hover:text-text"
                  >
                    <span className="hiw-index-number w-[1.375rem] shrink-0 font-medium text-text-3 tabular-nums">
                      {principle.number}
                    </span>
                    <span>{principle.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <ol className="lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6" role="list">
          {howIWork.principles.map((principle, i) => (
            <li
              key={principle.number}
              id={anchor(principle.number)}
              style={timeline(principle.number)}
              className={`hiw-principle reveal flex flex-col gap-4 border-t border-line pt-[clamp(1.5rem,2.1vw,1.875rem)] ${
                i === howIWork.principles.length - 1 ? "" : "pb-[clamp(2.25rem,3.6vw,3.25rem)]"
              }`}
            >
              <p aria-hidden="true" className="text-caption font-medium text-text-3 tabular-nums">
                {principle.number}
              </p>
              <h3 className="text-[clamp(1.75rem,1.38rem+1.52vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.03em]">
                {principle.title}
              </h3>
              <p className="max-w-[41rem] text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.55] text-text-2">
                {principle.body}
              </p>
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:gap-5">
                <p className="text-caption text-text-3">{t("inPractice")}</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-1" role="list">
                  {principle.seenIn.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={`/work/${slug}`}
                        className="group inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-text transition-colors duration-(--dur-fast) hover:text-accent-text"
                      >
                        <span className="underline decoration-line-strong decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] duration-(--dur-fast) group-hover:decoration-current">
                          {projects[slug].name}
                        </span>
                        <Icon
                          name="arrowRight"
                          size={14}
                          className="text-text-3 transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-0.5 rtl:-scale-x-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
