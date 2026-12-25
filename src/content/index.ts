import type { Locale } from "@/i18n/routing";
import { de } from "./de";
import { en } from "./en";
import { contentSchema, type Content } from "./schema";

// Validated once at module load; Record<Locale, …> forces an entry per locale.
const contentByLocale: Record<Locale, Content> = {
  de: contentSchema.parse(de),
  en: contentSchema.parse(en),
};

/** Content interface: validated content for one locale. */
export function getContent(locale: Locale): Content {
  return contentByLocale[locale];
}
