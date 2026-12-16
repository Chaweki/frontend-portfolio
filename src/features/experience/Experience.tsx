import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getCopy, projectOrder, projects } from "@/content";
import { formatPeriod } from "@/content/experience";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cvLink } from "@/lib/site";
import { Timeline } from "./Timeline";

/** A role whose company is also a case study links to it (Beenajah). */
function caseFor(company: string) {
  return projectOrder.find((slug) => projects[slug].name === company);
}

export async function Experience({ locale }: { locale: Locale }) {
  const t = await getTranslations("experience");
  const { experience } = getCopy(locale);

  return (
    <section id="experience" aria-labelledby="experience-title" className="page-container pt-(--section-gap)">
      <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-[42rem] flex-col gap-5">
          <h2 id="experience-title" className="text-display font-medium">
            {t("title")}
          </h2>
          <p className="text-[clamp(1rem,1.25vw,1.125rem)] text-text-2">{experience.intro}</p>
        </div>
        <ButtonLink {...cvLink(locale)} variant="secondary" icon="download">
          {t("downloadCv")}
        </ButtonLink>
      </div>

      <Timeline locale={locale} roles={experience.roles} />

      <ol className="mt-12 flex flex-col" role="list">
        {experience.roles.map((role) => (
          <li
            key={role.id}
            className="reveal grid gap-6 border-t border-line py-10 md:grid-cols-2 md:gap-x-6 lg:grid-cols-12"
          >
            <div className="flex flex-col gap-1 lg:col-span-3">
              <p className="text-body font-medium text-text">{formatPeriod(role.id, locale)}</p>
              <p className="text-small text-text-3">{role.where}</p>
            </div>
            <div className="flex flex-col gap-1 lg:col-span-3">
              <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-medium tracking-[-0.02em]">
                {caseFor(role.company) ? (
                  <Link href={`/work/${caseFor(role.company)}`} className="group inline-flex items-center gap-2 hover:text-accent-text">
                    {role.company}
                    <Icon name="arrowRight" size={20} className="text-text-3 transition-transform duration-(--dur-fast) group-hover:translate-x-1 rtl:-scale-x-100" />
                  </Link>
                ) : (
                  role.company
                )}
              </h3>
              <p className="text-body font-medium text-accent-text">{role.role}</p>
            </div>
            <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-6">
              <div className="grid gap-2 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                <p className="text-caption text-text-3">{t("whatIDid")}</p>
                <ul className="flex flex-col gap-2" role="list">
                  {role.did.map((item) => (
                    <li key={item} className="flex gap-3 text-body text-text">
                      <span aria-hidden="true" className="mt-[0.8em] h-px w-2.5 shrink-0 bg-text-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {role.projects ? (
                <div className="grid gap-2 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                  <p className="text-caption text-text-3">{t("projects")}</p>
                  <ul className="flex flex-col divide-y divide-line" role="list">
                    {role.projects.map((project) => (
                      <li key={project.name} className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
                        <p className="text-body font-medium text-text">
                          {project.slug ? (
                            <Link
                              href={`/work/${project.slug}`}
                              className="group inline-flex items-center gap-1.5 underline decoration-text-3 underline-offset-[0.25em] hover:text-accent-text hover:decoration-current"
                            >
                              {project.name}
                              <Icon name="arrowRight" size={14} className="text-text-3 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 rtl:-scale-x-100" />
                            </Link>
                          ) : (
                            project.name
                          )}
                        </p>
                        <div className="flex flex-col gap-0.5">
                          <p className="text-small text-text-2">{project.detail}</p>
                          <p className="text-caption text-text-3">{project.stack}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div className="grid gap-2 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                <p className="text-caption text-text-3">{t("stack")}</p>
                <p className="text-small text-text-2">{role.stack}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
