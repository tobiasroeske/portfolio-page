import type { Locale } from "@/i18n/routing";
import { de } from "./de";
import { en } from "./en";
import { contentSchema, type Content } from "./schema";

const byLocale: Record<Locale, unknown> = { de, en };

/** Content-Schnittstelle: validated content for one locale. */
export function getContent(locale: Locale): Content {
  return contentSchema.parse(byLocale[locale]);
}
