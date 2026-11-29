"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { buttonClass } from "./ThemeToggle";

/** Links to the same page in the other locale, so the open entry stays. */
const languageNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const other = locales.find((l) => l !== locale) ?? locale;
  const href = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`);

  return (
    <Link href={href} hrefLang={other} lang={other} className={buttonClass}>
      {languageNames[other]}
    </Link>
  );
}
