"use client";

import { useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { cvLink, site } from "@/lib/site";
import { LocaleSwitch } from "./LocaleSwitch";
import type { NavItem } from "./SiteHeader";
import { invokes, supportsInvokers } from "@/lib/invokers";

/** The phone and tablet navigation: a full-screen modal dialog. */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const pathname = usePathname();

  // Routes stay mounted (hidden) after navigation, so close the menu when the page changes.
  // Not on mount: a visitor may already have opened it natively before hydration.
  const shownPath = useRef(pathname);
  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    dialog.current?.close();
  }, [pathname]);

  const close = () => dialog.current?.close();
  /** Escape or the close button: back to the Menu button, where the visitor was. */
  const dismiss = () => {
    close();
    opener.current?.focus();
  };

  return (
    <>
      <button
        ref={opener}
        type="button"
        // The native command opens the menu even before React has hydrated;
        // the click handler covers browsers without invoker commands.
        {...invokes(menuId)}
        onClick={() => {
          if (!supportsInvokers()) dialog.current?.showModal();
        }}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-small font-medium text-text shadow-[inset_0_0_0_1px_var(--color-line-strong)] lg:hidden"
      >
        {t("menu")}
        <Icon name="menu" size={18} />
      </button>
      <dialog
        ref={dialog}
        id={menuId}
        aria-label={t("label")}
        className="mobile-menu lg:hidden"
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
      >
        <div className="flex min-h-full flex-col px-(--page-margin) pt-4 pb-10">
          <div className="flex h-14 items-center justify-between">
            <span className="text-small font-medium text-text-2">{site.name}</span>
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-small font-medium text-text shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
            >
              <Icon name="close" size={18} />
              {t("closeMenu")}
            </button>
          </div>
          <nav aria-label={t("label")} className="mt-10 flex-1">
            <ul className="flex flex-col" role="list">
              {items.map((item, index) => (
                <li key={item.href} className="border-b border-line" style={{ "--i": index } as React.CSSProperties}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="mobile-menu-link flex min-h-16 items-center justify-between text-h3 font-medium text-text"
                  >
                    {item.label}
                    <Icon name="arrowRight" size={22} className="text-text-3 rtl:-scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <a
              {...cvLink(locale)}
              className="inline-flex h-13 items-center gap-2.5 rounded-full bg-text px-6 text-body font-medium text-on-light"
            >
              {t("cvLabel")}
              <Icon name="download" />
            </a>
            <LocaleSwitch onNavigate={close} />
          </div>
        </div>
      </dialog>
    </>
  );
}
