import { getLocale, getTranslations } from "next-intl/server";
import { Icon } from "@/components/ui/Icon";
import { cvLink, liveContactLink, site } from "@/lib/site";

/**
 * The light section: two paths, recruiters and projects, plus profiles. The
 * showcase publishes no email address: its contact links open the live
 * portfolio's contact section.
 */
export async function Contact() {
  const t = await getTranslations("contact");
  const locale = await getLocale();

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-text text-on-light">
      <div className="page-container flex flex-col gap-16 pt-[clamp(6rem,9.7vw,8.75rem)] pb-[clamp(5rem,8.3vw,7.5rem)]">
        <div className="flex flex-col gap-8">
          <h2 id="contact-title" className="reveal max-w-[16ch] text-display font-medium">
            {t("title")}
          </h2>
          <a
            {...liveContactLink(locale)}
            className="group inline-flex max-w-full items-center gap-3 self-start text-[clamp(1.25rem,3.05vw,2.75rem)] leading-tight font-medium tracking-[-0.02em] break-words underline decoration-[#0c0c0e33] decoration-2 underline-offset-[0.2em] transition-[text-decoration-color] duration-(--dur-fast) hover:decoration-on-light"
          >
            {t("liveContact")}
            <Icon
              name="arrowUpRight"
              size={32}
              className="shrink-0 transition-transform duration-(--dur-fast) group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="reveal flex flex-col gap-4 rounded-(--radius-media) bg-[#e9e9e6] p-8">
            <p className="text-small font-medium text-on-light-2">{t("recruitersEyebrow")}</p>
            <h3 className="text-[clamp(1.5rem,2vw,1.75rem)] leading-tight font-medium tracking-[-0.02em]">
              {t("recruitersTitle")}
            </h3>
            <p className="max-w-[34rem] text-body text-on-light-2">{t("recruitersBody")}</p>
            <a
              {...cvLink(locale)}
              className="mt-2 inline-flex h-13 items-center gap-2.5 self-start rounded-full bg-on-light px-6 text-body font-medium text-text transition-[background-color,scale] duration-(--dur-fast) hover:bg-[#26262b] active:scale-[0.96]"
            >
              {t("recruitersAction")}
              <Icon name="download" />
            </a>
          </div>
          <div className="reveal flex flex-col gap-4 rounded-(--radius-media) bg-[#e9e9e6] p-8">
            <p className="text-small font-medium text-on-light-2">{t("projectsEyebrow")}</p>
            <h3 className="text-[clamp(1.5rem,2vw,1.75rem)] leading-tight font-medium tracking-[-0.02em]">
              {t("projectsTitle")}
            </h3>
            <p className="max-w-[34rem] text-body text-on-light-2">{t("projectsBody")}</p>
            <a
              {...liveContactLink(locale)}
              className="mt-2 inline-flex h-13 items-center gap-2.5 self-start rounded-full bg-on-light px-6 text-body font-medium text-text transition-[background-color,scale] duration-(--dur-fast) hover:bg-[#26262b] active:scale-[0.96]"
            >
              {t("projectsAction")}
              <Icon name="arrowUpRight" />
            </a>
          </div>
        </div>

        <ul className="flex flex-col gap-4 border-t border-[#0c0c0e1f] pt-8 sm:flex-row sm:gap-12" role="list" aria-label={t("profiles")}>
          {[
            { name: "GitHub", ...site.github },
            { name: "LinkedIn", ...site.linkedin },
          ].map((profile) => (
            <li key={profile.name}>
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-3 text-body"
              >
                <span className="font-medium">{profile.name}</span>
                <span className="text-on-light-2 underline decoration-[#0c0c0e33] underline-offset-[0.25em] group-hover:decoration-on-light">
                  {profile.label}
                </span>
                <Icon name="arrowUpRight" size={16} className="transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
