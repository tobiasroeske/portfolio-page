import type { Locale } from "@/i18n/routing";

/** CV file per locale in /public/cv. Public versions only: no address, phone, birth date or references. */
const cvFiles: Record<Locale, string> = {
  de: "/cv/tobias-roeske-cv-de.pdf",
  en: "/cv/tobias-roeske-cv-en.pdf",
};

export function cvHref(locale: Locale): string {
  return cvFiles[locale];
}
