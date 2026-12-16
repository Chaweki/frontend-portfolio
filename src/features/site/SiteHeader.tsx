import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { cvLink, site } from "@/lib/site";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileMenu } from "./MobileMenu";

export interface NavItem {
  href: string;
  label: string;
}

export async function SiteHeader() {
  const t = await getTranslations("nav");
  const locale = await getLocale();
  const items: NavItem[] = [
    { href: "/#work", label: t("work") },
    { href: "/#experience", label: t("experience") },
    { href: "/#about", label: t("about") },
    { href: "/#contact", label: t("contact") },
  ];

  return (
    <header className="site-header sticky top-0 z-40 h-(--header-h)">
      <div className="page-container flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-body font-medium tracking-[-0.01em] whitespace-nowrap text-text"
        >
          {/* V6 shortens the name on phones. The spoken name starts with what is visible (WCAG 2.5.3). */}
          <span className="sm:hidden">A. C. Maamri</span>
          <span className="max-sm:hidden">{site.name}</span>
          <span className="sr-only">, {t("homeSuffix")}</span>
        </Link>
        <nav aria-label={t("label")} className="hidden lg:block">
          <ul className="flex items-center gap-1" role="list">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-small font-medium text-text-2 transition-colors duration-(--dur-fast) hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <LocaleSwitch className="max-lg:hidden" />
          <a
            {...cvLink(locale)}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-text px-5 text-small font-medium text-on-light transition-[background-color,scale] duration-(--dur-fast) hover:bg-white active:scale-[0.96] lg:inline-flex"
          >
            {t("cv")}
            <span className="sr-only">: {t("cvLabel")}</span>
            <Icon name="download" size={16} />
          </a>
          <MobileMenu items={items} />
        </div>
      </div>
    </header>
  );
}
