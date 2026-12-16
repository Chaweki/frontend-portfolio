import type { CSSProperties } from "react";
import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { formatPeriod, isOngoing, monthIndex, rolePeriods, type RoleId, type YearMonth } from "@/content/experience";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** The month the page is rendered in, refreshed daily, so the axis always reaches the present. */
async function currentMonth(): Promise<YearMonth> {
  "use cache";
  cacheLife("days");
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}` as YearMonth;
}

/** A year label starting this close to the end of the axis would overflow it, so it is left out (its line stays). */
const LAST_LABEL_AT = 92;

/**
 * At-a-glance timeline: one track per role, so overlapping periods (freelance
 * work alongside employment) never collide. Dates come from content/experience.ts.
 */
export async function Timeline({ locale, roles }: { locale: Locale; roles: readonly { id: RoleId; company: string }[] }) {
  const t = await getTranslations("experience");
  const now = await currentMonth();

  const firstYear = Math.min(...roles.map(({ id }) => Number(rolePeriods[id].start.slice(0, 4))));
  const lastYear = Number(now.slice(0, 4));
  // Through the end of the current month.
  const total = monthIndex(now, firstYear) + 1;
  const pct = (months: number) => (months * 100) / total;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  return (
    <figure className="reveal mt-14 hidden md:block" aria-label={t("timelineLabel", { start: firstYear })}>
      <div className="grid grid-cols-[minmax(9rem,13rem)_minmax(0,1fr)] gap-x-8 border-b border-line">
        {/* Year lines and the "now" line, behind every track. */}
        <div aria-hidden="true" className="pointer-events-none relative" style={{ gridColumn: 2, gridRow: "1 / 4" }}>
          {years.map((year) => (
            <span
              key={year}
              className="absolute top-0 bottom-0 border-s border-line"
              style={{ insetInlineStart: `${pct((year - firstYear) * 12)}%` }}
            />
          ))}
          <span className="absolute end-0 top-0 bottom-0 border-e border-dashed border-accent/40" />
        </div>

        <div aria-hidden="true" style={{ gridColumn: 1, gridRow: 1 }} />
        <div aria-hidden="true" className="relative h-8 text-caption text-text-3" style={{ gridColumn: 2, gridRow: 1 }}>
          {years
            .filter((year) => pct((year - firstYear) * 12) <= LAST_LABEL_AT)
            .map((year) => (
              <span key={year} className="absolute top-0 ps-2" style={{ insetInlineStart: `${pct((year - firstYear) * 12)}%` }}>
                {year}
              </span>
            ))}
        </div>

        <ol role="list" className="grid grid-cols-subgrid" style={{ gridColumn: "1 / -1", gridRow: 2 }}>
          {roles.map(({ id, company }) => {
            const { start, end } = rolePeriods[id];
            const ongoing = isOngoing(id);
            const from = monthIndex(start, firstYear);
            const to = end ? monthIndex(end, firstYear) + 1 : total;
            const bar = {
              insetInlineStart: `${pct(from)}%`,
              width: `${pct(to - from)}%`,
            } as CSSProperties;
            return (
              <li key={id} className="col-span-2 grid min-h-14 grid-cols-subgrid items-center">
                <p className="flex flex-col py-2">
                  <span className={cn("text-small font-medium", ongoing ? "text-text" : "text-text-2")}>{company}</span>
                  <span className={cn("text-caption", ongoing ? "text-accent-text" : "text-text-3")}>{formatPeriod(id, locale)}</span>
                </p>
                <div aria-hidden="true" className="relative h-2.5">
                  <span
                    className={cn(
                      "absolute inset-y-0 my-auto h-1.5 rounded-full",
                      ongoing ? "bg-accent" : "bg-text-3/60",
                    )}
                    style={bar}
                  />
                  {ongoing ? (
                    <span className="absolute end-0 top-1/2 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-accent/20 rtl:-translate-x-1/2" />
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>

        {/* "Now" sits under the tracks, at the end of the axis, clear of every year label. */}
        <div aria-hidden="true" className="relative h-9" style={{ gridColumn: 2, gridRow: 3 }}>
          <span className="absolute end-0 top-2 pe-2 text-caption text-accent-text">{t("now")}</span>
        </div>
      </div>
    </figure>
  );
}
