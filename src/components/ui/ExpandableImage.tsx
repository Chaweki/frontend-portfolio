"use client";

import { useId, useRef } from "react";
import { useTranslations } from "next-intl";
import type { MediaId } from "@/content/media.generated";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import { MediaImage, isPhoneShot } from "./MediaImage";
import { StandInCaption } from "./StandInTag";
import { isPublished } from "@/content/publication";
import { invokes, supportsInvokers } from "@/lib/invokers";

interface ExpandableImageProps {
  id: MediaId;
  alt: string;
  caption: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  lang?: string;
}

/**
 * An image that opens larger in a modal dialog. The native <dialog> gives
 * focus trapping, Escape to close and focus return to the trigger.
 */
export function ExpandableImage({ id, alt, caption, sizes, className, imageClassName, lang }: ExpandableImageProps) {
  const t = useTranslations("caseStudy");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const phone = isPhoneShot(id);

  // An image awaiting permission has nothing to enlarge.
  if (!isPublished(id)) {
    return (
      <div className={cn("relative block w-full", className)}>
        <MediaImage id={id} alt={alt} sizes={sizes} className={imageClassName} />
      </div>
    );
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        {...invokes(dialogId)}
        onClick={() => {
          if (!supportsInvokers()) dialog.current?.showModal();
        }}
        aria-label={t("expand", { caption })}
        aria-haspopup="dialog"
        className={cn(
          "group relative block w-full cursor-zoom-in overflow-hidden text-start",
          "focus-visible:outline-offset-4",
          className,
        )}
      >
        <MediaImage
          id={id}
          alt={alt}
          sizes={sizes}
          lang={lang}
          className={cn(
            "transition-transform duration-(--dur-slow) ease-out group-hover:scale-[1.015]",
            imageClassName,
          )}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-3 top-3 grid size-9 place-items-center rounded-full bg-bg/80 text-text opacity-0 backdrop-blur-sm transition-opacity duration-(--dur-fast) group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Icon name="expand" size={16} />
        </span>
      </button>
      <dialog
        ref={dialog}
        id={dialogId}
        aria-label={t("dialogLabel")}
        className="lightbox"
        // Chromium returns focus to the trigger on close; WebKit does not, so do it here.
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          // A click on the backdrop (the dialog itself, outside its content) closes it.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="lightbox-body">
          <div className={cn("lightbox-image", phone && "lightbox-image--phone")}>
            <MediaImage id={id} alt={alt} sizes="(min-width: 1024px) 90vw, 100vw" lang={lang} />
          </div>
          <div className="flex items-start justify-between gap-6">
            <p className="max-w-[65ch] text-small text-text-2">
              <StandInCaption id={id} caption={caption} />
            </p>
            <form method="dialog">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-bg-elevated px-4 text-small font-medium text-text transition-colors duration-(--dur-fast) hover:bg-line"
              >
                <Icon name="close" size={16} />
                {t("close")}
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
