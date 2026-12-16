import { getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/Icon";
import { MediaImage } from "@/components/ui/MediaImage";
import { getCopy, projects } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function Expertise({ locale }: { locale: Locale }) {
  const t = await getTranslations("expertise");
  // Thumbnails have empty alt text: the project name is written next to each one.
  const { expertise } = getCopy(locale);

  return (
    <section aria-labelledby="expertise-title" className="mt-(--section-gap) bg-bg-raised py-(--section-gap)">
      <div className="page-container">
        <div className="reveal flex flex-col gap-6">
          <h2 id="expertise-title" className="text-h2 font-medium">
            {t("title")}
          </h2>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[44rem] text-[clamp(1rem,1.25vw,1.125rem)] text-text-2">{expertise.intro}</p>
            <ul className="flex flex-col gap-2 text-caption text-text-2" role="list">
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-5 w-7 rounded-[4px] bg-[linear-gradient(135deg,#3d3d44,#2a2a30)]" />
                {t("legendCase")}
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="grid h-5 w-7 place-items-center rounded-[4px] bg-bg-elevated text-text-3">
                  <Icon name="briefcase" size={12} />
                </span>
                {t("legendRole")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-16">
          {expertise.groups.map((group) => (
            <div key={group.title} className="flex flex-col">
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <h3 className="text-small font-medium text-accent-text">{group.title}</h3>
                <span className="text-caption text-text-3">{group.range}</span>
              </div>
              <ul role="list">
                {group.areas.map((area) => (
                  <li key={area.number} className="reveal grid gap-6 border-b border-line py-8 lg:grid-cols-12 lg:gap-x-6">
                    <p className="text-small font-medium text-text-3 tabular-nums lg:col-span-1">{area.number}</p>
                    <div className="flex flex-col gap-2 lg:col-span-4">
                      <h4 className="text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-medium tracking-[-0.02em]">
                        {area.title}
                      </h4>
                      <p className="text-body text-text-2">{area.body}</p>
                    </div>
                    <div className="flex flex-col gap-4 lg:col-span-7">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
                        <p className="w-24 shrink-0 pt-3 text-caption text-text-3">{t("seenIn")}</p>
                        <ul className="flex flex-wrap gap-2" role="list">
                          {area.seenIn.map((item) =>
                            "slug" in item ? (
                              <li key={item.slug}>
                                <Link
                                  href={`/work/${item.slug}`}
                                  className="group flex min-h-12 items-center gap-3 rounded-[10px] bg-bg-elevated py-1.5 ps-1.5 pe-4 transition-colors duration-(--dur-fast) hover:bg-line"
                                >
                                  <span className="relative block h-9.5 w-14 overflow-hidden rounded-[6px]">
                                    <MediaImage id={item.media} alt="" sizes="64px" fill quality={75} />
                                  </span>
                                  <span className="flex flex-col">
                                    <span className="text-small font-medium text-text">{projects[item.slug].name}</span>
                                    <span className="text-caption text-text-3">{t("caseStudy")}</span>
                                  </span>
                                </Link>
                              </li>
                            ) : (
                              <li key={item.experience} className="flex min-h-12 items-center gap-3 rounded-[10px] py-1.5 ps-1.5 pe-4 shadow-[inset_0_0_0_1px_var(--color-line)]">
                                <span aria-hidden="true" className="grid h-9.5 w-9.5 place-items-center rounded-[6px] bg-bg-elevated text-text-3">
                                  <Icon name="briefcase" size={14} />
                                </span>
                                <span className="flex flex-col">
                                  <span className="text-small font-medium text-text-2">{item.experience}</span>
                                  <span className="text-caption text-text-3">{t("role")}</span>
                                </span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                        <p className="w-24 shrink-0 text-caption text-text-3">{t("builtWith")}</p>
                        <p className="text-small text-text-2">{area.builtWith}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
