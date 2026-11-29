import type { Locale } from "@/i18n/routing";
import { de } from "./de";
import { en } from "./en";
import { contentSchema, type Content, type Station } from "./schema";

const byStartDesc = (a: Station, b: Station) => b.start.localeCompare(a.start);

function parse(raw: Content): Content {
  const c = contentSchema.parse(raw);
  return { ...c, timeline: [...c.timeline].sort(byStartDesc) };
}

// Validated once at module load; Record<Locale, …> forces an entry per locale.
const contentByLocale: Record<Locale, Content> = {
  de: parse(de),
  en: parse(en),
};

/** Content interface: validated content for one locale. */
export function getContent(locale: Locale): Content {
  return contentByLocale[locale];
}

const toLabel = (month: string) => `${month.slice(5)}/${month.slice(0, 4)}`;

/** Period such as "04/2026 – heute"; an open end renders as the locale's "present". */
export function getStationPeriod(locale: Locale, s: Station): string {
  const end =
    s.end === "present" ? getContent(locale).ui.present : toLabel(s.end);
  return `${toLabel(s.start)} – ${end}`;
}
