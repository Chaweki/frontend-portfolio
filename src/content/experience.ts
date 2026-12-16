/**
 * The dates of every role: the single source for the site's experience list
 * and its timeline. Dates are months ("2024-05").
 *
 * Roles can overlap: the current freelance work runs alongside Beenajah from
 * July 2024 to May 2025, on purpose.
 */
import type { Locale } from "@/i18n/routing";

export type YearMonth = `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

export const roleIds = ["freelance-current", "beenajah", "white-bay", "freelance-2021"] as const;
export type RoleId = (typeof roleIds)[number];

export interface RolePeriod {
  company: string;
  /** First month. */
  start: YearMonth;
  /** Last month, inclusive. Unset while the role is ongoing. */
  end?: YearMonth;
}

export const rolePeriods: Record<RoleId, RolePeriod> = {
  "freelance-current": { company: "Freelance", start: "2024-07" },
  beenajah: { company: "Beenajah", start: "2024-05", end: "2025-05" },
  "white-bay": { company: "White Bay Limited", start: "2022-07", end: "2024-06" },
  "freelance-2021": { company: "Freelance", start: "2021-04", end: "2022-07" },
};

export function isOngoing(id: RoleId): boolean {
  return rolePeriods[id].end === undefined;
}

// Full month names ("July 2024 – Present").
const months: Record<Locale, readonly string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
};

const present: Record<Locale, string> = { en: "Present", fr: "Aujourd’hui" };

function formatMonth(value: YearMonth, locale: Locale): string {
  const [year, month] = value.split("-");
  return `${months[locale][Number(month) - 1]} ${year}`;
}

/**
 * "May 2024 – May 2025", "July 2024 – Present"; in French "Juillet 2024 –
 * Aujourd’hui", "Mai 2024 – mai 2025" (a period opens with a capital).
 */
export function formatPeriod(id: RoleId, locale: Locale): string {
  const { start, end } = rolePeriods[id];
  const period = `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : present[locale]}`;
  return period.charAt(0).toUpperCase() + period.slice(1);
}

/** Months since January of `fromYear`, at the start of the given month. */
export function monthIndex(value: YearMonth, fromYear: number): number {
  const [year, month] = value.split("-").map(Number) as [number, number];
  return (year - fromYear) * 12 + (month - 1);
}
