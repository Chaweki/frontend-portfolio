"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { MediaImage } from "@/components/ui/MediaImage";
import type { MediaId } from "@/content/media.generated";
import type { HeroLabel } from "@/content/types";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";

interface Layer {
  media: MediaId;
  alt: string;
  label: HeroLabel;
}

/**
 * Store Manager as four stacked layers, from the gold rate at the top to the
 * storefront at the bottom (Pencil: each layer rx 56°, rz −38°, distance 2600, scale 0.62, 140 px apart).
 * The layers spread apart as the stack scrolls into view. Choosing a layer,
 * with a pointer or with the arrow keys, brings it forward; its explanation
 * stays next to it. With reduced motion the stack is shown already spread.
 */
export function ExplodedLayers({ layers, idPrefix }: { layers: Layer[]; idPrefix: string }) {
  const t = useTranslations("work");
  const reduce = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  // Layers arrive bottom first; the top of the stack (index 0) is the gold rate.
  const [selected, setSelected] = useState(0);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "center center"] });
  const spread = useTransform(scrollYProgress, [0, 1], ["3cqw", "9.72cqw"]);

  const select = (index: number, focus = false) => {
    const next = (index + layers.length) % layers.length;
    setSelected(next);
    if (focus) buttons.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: layers.length - 1,
    };
    const target = keys[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  };

  return (
    <div ref={root} className="layers">
      <div className="layers-stage">
        <motion.div
          className="layers-stack"
          style={{ "--spread": reduce ? "9.72cqw" : spread } as unknown as CSSProperties}
        >
          {layers.map((layer, index) => {
            // Bottom layer first in paint order so the top of the stack sits above.
            const depth = layers.length - 1 - index;
            return (
              <div
                key={layer.media}
                className={cn("layers-layer", selected === index && "is-selected")}
                style={{ "--d": depth, zIndex: depth } as CSSProperties}
                onPointerEnter={() => setSelected(index)}
              >
                <MediaImage
                  id={layer.media}
                  alt={layer.alt}
                  sizes="(min-width: 768px) 70vw, 120vw"
                  className="rounded-[14px]"
                />
              </div>
            );
          })}
        </motion.div>
      </div>

      <div role="radiogroup" aria-label={t("layersLabel")} className="layers-labels">
        {layers.map((layer, index) => (
          <div key={layer.media} className={cn("layers-label", selected === index && "is-selected")} style={{ "--row": index } as CSSProperties}>
            <span aria-hidden="true" className="layers-leader" />
            <button
              ref={(el) => {
                buttons.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected === index}
              aria-describedby={`${idPrefix}-layer-${index}`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              onPointerEnter={() => setSelected(index)}
              className="layers-button"
            >
              {layer.label.title}
            </button>
            <p id={`${idPrefix}-layer-${index}`} className="layers-body">
              {layer.label.body}
            </p>
          </div>
        ))}
        <p className="layers-hint">{t("layersHint")}</p>
      </div>
    </div>
  );
}
