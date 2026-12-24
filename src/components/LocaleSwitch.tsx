"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { locales, type Locale } from "@/i18n/routing";
import { buttonClass } from "./ThemeToggle";

const languageNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

/** Link props to the same page in the other locale, so the open entry stays. */
export function useLocaleSwitch(locale: Locale) {
  const pathname = usePathname();
  const router = useRouter();
  const other = locales.find((l) => l !== locale) ?? locale;
  const href = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`);

  return {
    href,
    hrefLang: other,
    onClick(e: MouseEvent) {
      // Keep #inhalte so the mobile list stays open across the switch.
      if (!location.hash || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      router.push(href + location.hash);
    },
  };
}

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const link = useLocaleSwitch(locale);
  return (
    <Link {...link} lang={link.hrefLang} className={buttonClass}>
      {languageNames[link.hrefLang]}
    </Link>
  );
}
