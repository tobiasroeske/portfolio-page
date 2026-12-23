import type { Locale } from "@/i18n/routing";

/** CV file per locale in /public/cv. cv-en.pdf is a placeholder copy of the German CV until the real file is provided. */
const cvFiles: Record<Locale, string> = {
  de: "/cv/tobias-roeske-cv-de.pdf",
  en: "/cv/tobias-roeske-cv-en.pdf",
};

export function cvHref(locale: Locale): string {
  return cvFiles[locale];
}
