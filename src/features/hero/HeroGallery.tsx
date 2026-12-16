"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { MediaImage } from "@/components/ui/MediaImage";
import { StandInOverlay, isStandIn } from "@/components/ui/StandInTag";
import type { MediaId } from "@/content/media.generated";
import type { ProjectSlug } from "@/content/types";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";

export interface GalleryTile {
  slug: ProjectSlug;
  media: MediaId;
  alt: string;
}

export interface ShowcaseItem {
  slug: ProjectSlug;
  name: string;
  tagline: string;
}

const CYCLE_MS = 5000;
/** The tile Lighthouse reports as the largest contentful paint on phones. */
const LCP_TILE = 5;

/**
 * The hero's field of work: every project's screens on a tilted plane.
 * - drifts slowly (CSS), with a pause control, and not at all with reduced motion;
 * - tilts towards a fine pointer (Motion springs), never on touch;
 * - the "Now showing" pill walks through the projects in the approved order
 *   and brightens that project's tiles.
 */
export function HeroGallery({ tiles, showcase }: { tiles: GalleryTile[]; showcase: ShowcaseItem[] }) {
  const t = useTranslations("hero");
  const reduce = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [index, setIndex] = useState(0);
  const [finePointer, setFinePointer] = useState(false);

  const still = reduce || paused;
  const current = showcase[index % showcase.length] ?? showcase[0];

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (still || hovering) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % showcase.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [still, hovering, showcase.length]);

  // Pointer depth: -1..1 on each axis, smoothed by springs.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });
  const rotateX = useTransform(sy, [-1, 1], [59, 53]);
  const rotateZ = useTransform(sx, [-1, 1], [-14, -10]);
  const x = useTransform(sx, [-1, 1], [24, -24]);
  const y = useTransform(sy, [-1, 1], [16, -16]);
  const tilt = finePointer && !reduce;

  useEffect(() => {
    if (!tilt) return;
    const onMove = (event: PointerEvent) => {
      px.set((event.clientX / window.innerWidth) * 2 - 1);
      py.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [tilt, px, py]);

  return (
    <>
      <div className="hero-field" aria-hidden="true">
        <motion.div
          className="hero-plane"
          style={tilt ? { rotateX, rotateZ, x, y, scale: 0.86 } : undefined}
          data-still={still || undefined}
        >
          <div className="hero-grid">
            {tiles.map((tile, i) => (
              <div
                key={`${tile.media}-${i}`}
                className={cn("hero-tile", current && tile.slug === current.slug && "is-current")}
                style={{ "--i": i } as CSSProperties}
              >
                <MediaImage
                  id={tile.media}
                  alt=""
                  sizes="(min-width: 768px) 560px, 360px"
                  quality={75}
                  eager={i < 6}
                  // On phones this tile is the page's largest paint; fetch it first.
                  priority={i === LCP_TILE}
                  fill
                  className="object-top"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div
        className="hero-controls"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        {current ? (
          <Link
            href={`/work/${current.slug}`}
            className="group inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full bg-bg-raised/95 py-2 ps-3.5 pe-4 text-small transition-colors duration-(--dur-fast) hover:bg-bg-elevated"
          >
            <span aria-hidden="true" className="relative flex size-2">
              {!still ? (
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              ) : null}
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            <span className="sr-only">{t("nowShowing")}: </span>
            <span key={current.slug} className="hero-now flex min-w-0 items-baseline gap-2">
              <span className="font-medium whitespace-nowrap text-text">{current.name}</span>
              <span className="truncate text-text-2">{current.tagline}</span>
            </span>
            <Icon
              name="arrowRight"
              size={16}
              className="shrink-0 text-text-3 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 rtl:-scale-x-100"
            />
          </Link>
        ) : null}
        {!reduce ? (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? t("playMotion") : t("pauseMotion")}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-bg-raised/95 text-text-2 transition-colors duration-(--dur-fast) hover:bg-bg-elevated hover:text-text"
          >
            <Icon name={paused ? "play" : "pause"} size={16} />
          </button>
        ) : null}
      </div>
      {tiles.some((tile) => isStandIn(tile.media)) ? <StandInOverlay many className="hero-standin" /> : null}
    </>
  );
}
