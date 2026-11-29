import type { Locale } from "@/i18n/routing";

/** CV file per locale in /public/cv. English falls back to German until cv-en.pdf is provided. */
const cvFiles: Record<Locale, string> = {
  de: "/cv/tobias-roeske-cv-de.pdf",
  en: "/cv/tobias-roeske-cv-de.pdf",
};

export function cvHref(locale: Locale): string {
  return cvFiles[locale];
}
