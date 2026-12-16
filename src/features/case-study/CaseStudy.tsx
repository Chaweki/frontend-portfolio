import { getTranslations } from "next-intl/server";
import { ChipList, Chip } from "@/components/ui/Chip";
import { Figure } from "@/components/ui/Figure";
import { Icon } from "@/components/ui/Icon";
import { MediaImage, isPhoneShot } from "@/components/ui/MediaImage";
import { StandInOverlay, isStandIn } from "@/components/ui/StandInTag";
import { getCopy, nextProject, projectOrder, projects } from "@/content";
import type { CaseLink, Figure as FigureCopy, ProjectSlug } from "@/content/types";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { CaseHero } from "./CaseHero";

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-h3 font-medium lg:col-span-5">
      {children}
    </h2>
  );
}

/** Screens of one decision or demo: phones side by side, wide screens full width. */
function Figures({ figures, alt, rtl }: { figures: FigureCopy[]; alt: Record<string, string>; rtl: (id: FigureCopy["media"]) => boolean }) {
  if (figures.length === 0) return null;
  const phones = figures.filter((f) => isPhoneShot(f.media));
  const wide = figures.filter((f) => !isPhoneShot(f.media));
  return (
    <div className="flex flex-col gap-10">
      {wide.map((figure) => (
        <Figure
          key={figure.media}
          id={figure.media}
          alt={alt[figure.media] ?? ""}
          caption={figure.caption}
          rtl={rtl(figure.media)}
          sizes="(min-width: 1440px) 900px, (min-width: 1024px) 62vw, 92vw"
        />
      ))}
      {phones.length > 0 ? (
        <div className="grid grid-cols-2 gap-6 sm:flex sm:flex-wrap sm:gap-8">
          {phones.map((figure) => (
            <Figure key={figure.media} id={figure.media} alt={alt[figure.media] ?? ""} caption={figure.caption} rtl={rtl(figure.media)} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function LinkRow({ link, newTab }: { link: CaseLink; newTab: string }) {
  const content = (
    <>
      <span className="text-body font-medium text-text">{link.label}</span>
      <span className="text-small text-text-2">{link.state}</span>
    </>
  );
  const row = "grid min-h-16 grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 sm:grid-cols-[14rem_1fr_auto]";
  if (!link.href) {
    return (
      <div className={row}>
        {content}
        <span aria-hidden="true" className="col-start-2 row-span-2 row-start-1 size-5 sm:col-start-3 sm:row-span-1" />
      </div>
    );
  }
  const icon = (
    <Icon
      name={link.href.startsWith("http") ? "arrowUpRight" : "arrowRight"}
      className="col-start-2 row-span-2 row-start-1 text-text-3 transition-[translate,color] duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:text-text sm:col-start-3 sm:row-span-1 rtl:-scale-x-100"
    />
  );
  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cn("group", row)}>
        {content}
        <span className="sr-only"> ({newTab})</span>
        {icon}
      </a>
    );
  }
  return (
    <Link href={`/${link.href}`} className={cn("group", row)}>
      {content}
      {icon}
    </Link>
  );
}

export async function CaseStudy({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const t = await getTranslations("caseStudy");
  const copy = getCopy(locale);
  const project = projects[slug];
  const projectCopy = copy.projects[slug];
  const cs = projectCopy.caseStudy;
  const rtl = (id: FigureCopy["media"]) => project.rtlMedia?.includes(id) ?? false;
  const next = nextProject(slug).slug;
  const index = projectOrder.indexOf(slug) + 1;

  return (
    <article aria-labelledby="case-title">
      <header className="page-container flex flex-col gap-8 pt-8 pb-14 md:pt-12 md:pb-20">
        <nav aria-label={t("allWork")} className="flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="group inline-flex min-h-11 items-center gap-2 text-small font-medium text-text-2 transition-colors duration-(--dur-fast) hover:text-text"
          >
            <Icon name="arrowLeft" size={16} className="transition-transform duration-(--dur-fast) group-hover:-translate-x-0.5 rtl:-scale-x-100" />
            {t("allWork")}
          </Link>
          <p className="text-caption text-text-3 tabular-nums">{t("projectOf", { index, total: projectOrder.length })}</p>
        </nav>
        <h1 id="case-title" className="text-display font-medium">
          {project.name}
        </h1>
        <p className="max-w-[46rem] text-lead text-text-2">{cs.lead}</p>
        <ChipList chips={cs.chips} />
        <dl aria-label={t("facts")} className="mt-4 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {cs.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1.5 border-t border-line pt-4">
              <dt className="text-caption font-medium text-text-3">{fact.label}</dt>
              <dd className="text-body text-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <CaseHero project={project} copy={projectCopy} alt={copy.alt} />

      <div className="page-container flex flex-col gap-(--section-gap) py-(--section-gap)">
        <section aria-labelledby="overview" className="reveal grid gap-6 lg:grid-cols-12 lg:gap-x-6">
          <SectionTitle id="overview">{t("overview")}</SectionTitle>
          <div className="flex max-w-[42rem] flex-col gap-5 lg:col-span-7">
            {cs.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-body text-text-2">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section aria-labelledby="contribution" className="reveal grid gap-6 lg:grid-cols-12 lg:gap-x-6">
          <SectionTitle id="contribution">{t("contribution")}</SectionTitle>
          <div className="flex flex-col gap-4 lg:col-span-7">
            <ul className="flex flex-col divide-y divide-line border-y border-line" role="list">
              {cs.contribution.map((item) => (
                <li key={item} className="py-4 text-body text-text">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="decisions" className="flex flex-col gap-10">
          <h2 id="decisions" className="reveal text-h2 font-medium">
            {t("decisions")}
          </h2>
          <ol className="flex flex-col" role="list">
            {cs.decisions.map((decision) => (
              <li key={decision.title} className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-x-6 lg:py-14">
                <div className="reveal flex flex-col gap-2 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                  <p className="text-caption text-text-3">{t("challenge")}</p>
                  <h3 className="text-[clamp(1.375rem,2vw,1.75rem)] leading-tight font-medium tracking-[-0.02em]">
                    {decision.title}
                  </h3>
                </div>
                <div className="flex flex-col gap-8 lg:col-span-8">
                  <div className="reveal flex flex-col gap-2">
                    <p className="text-caption text-accent-text">{t("decision")}</p>
                    <p className="max-w-[46rem] text-body text-text">{decision.body}</p>
                  </div>
                  <Figures figures={decision.figures} alt={copy.alt} rtl={rtl} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {cs.demos.length > 0 ? (
          <section aria-labelledby="demos" className="flex flex-col gap-10">
            <h2 id="demos" className="reveal text-h2 font-medium">
              {t("demos")}
            </h2>
            <DemoGrid figures={cs.demos} alt={copy.alt} rtl={rtl} />
          </section>
        ) : null}

        {cs.status ? (
          <section aria-labelledby="status" className="grid gap-6 lg:grid-cols-12 lg:gap-x-6">
            <SectionTitle id="status">{cs.status.title}</SectionTitle>
            <dl className="flex flex-col divide-y divide-line border-y border-line lg:col-span-7">
              {cs.status.rows.map((row) => (
                <div key={row.label} className="grid gap-3 py-5 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-small font-medium text-text-3">{row.label}</dt>
                  <dd className="flex flex-col items-start gap-2">
                    <Chip {...row.chip} />
                    <span className="text-body text-text-2">{row.body}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <section aria-labelledby="stack" className="grid gap-6 lg:grid-cols-12 lg:gap-x-6">
          <SectionTitle id="stack">{cs.stack.title}</SectionTitle>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              {cs.stack.columns.map((column) => (
                <div key={column.title} className="flex flex-col gap-3 border-t border-line pt-4">
                  <h3 className="text-small font-medium text-text-3">{column.title}</h3>
                  <ul className="flex flex-col gap-1.5" role="list">
                    {column.items.map((item) => (
                      <li key={item} className="text-body text-text">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {cs.stack.note ? <p className="text-small text-text-3">{cs.stack.note}</p> : null}
          </div>
        </section>

        <section aria-labelledby="links" className="grid gap-6 lg:grid-cols-12 lg:gap-x-6">
          <SectionTitle id="links">{t("links")}</SectionTitle>
          <ul className="flex flex-col divide-y divide-line border-y border-line lg:col-span-7" role="list">
            {cs.links.map((link) => (
              <li key={link.label}>
                <LinkRow link={link} newTab={t("opensInNewTab")} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <nav aria-label={t("next")} className="border-t border-line">
        <Link href={`/work/${next}`} className="group page-container grid gap-8 py-16 md:grid-cols-12 md:items-center md:gap-x-6 md:py-24">
          <div className="flex flex-col gap-3 md:col-span-6">
            <p className="text-small text-text-3">{t("next")}</p>
            <p className="text-h2 font-medium transition-colors duration-(--dur-fast) group-hover:text-accent-text">
              {projects[next].name}
            </p>
            <p className="text-body text-text-2">{copy.projects[next].tagline}</p>
            <Icon
              name="arrowRight"
              size={28}
              className="mt-2 text-text-3 transition-[translate,color] duration-(--dur-base) group-hover:translate-x-2 group-hover:text-text rtl:-scale-x-100"
            />
          </div>
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-(--radius-media) bg-bg-raised media-outline md:col-span-6"
            data-stand-in-scope=""
          >
            <MediaImage
              id={projects[next].cover}
              alt=""
              sizes="(min-width: 768px) 46vw, 92vw"
              fill
              quality={75}
              className="object-top transition-transform duration-(--dur-slow) ease-out group-hover:scale-[1.02]"
            />
            {isStandIn(projects[next].cover) ? <StandInOverlay className="top-3 start-3" /> : null}
          </div>
        </Link>
      </nav>
    </article>
  );
}

/** Demonstrations: wide screens two by two on large screens, phones in a row. */
function DemoGrid({ figures, alt, rtl }: { figures: FigureCopy[]; alt: Record<string, string>; rtl: (id: FigureCopy["media"]) => boolean }) {
  const phones = figures.filter((f) => isPhoneShot(f.media));
  const wide = figures.filter((f) => !isPhoneShot(f.media));
  return (
    <div className="flex flex-col gap-12">
      {wide.length > 0 ? (
        <div className={cn("grid gap-x-6 gap-y-12", wide.length > 1 && "lg:grid-cols-2")}>
          {wide.map((figure) => (
            <Figure
              key={figure.media}
              id={figure.media}
              alt={alt[figure.media] ?? ""}
              caption={figure.caption}
              rtl={rtl(figure.media)}
              className="reveal-media"
              sizes={wide.length > 1 ? "(min-width: 1024px) 46vw, 92vw" : "(min-width: 1440px) 1312px, 92vw"}
            />
          ))}
        </div>
      ) : null}
      {phones.length > 0 ? (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {phones.map((figure) => (
            <Figure key={figure.media} id={figure.media} alt={alt[figure.media] ?? ""} caption={figure.caption} rtl={rtl(figure.media)} className="reveal-media" />
          ))}
        </div>
      ) : null}
    </div>
  );
}
