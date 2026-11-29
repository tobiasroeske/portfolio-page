"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { buttonClass } from "./ThemeToggle";

/** Links to the same page in the other locale, so the open entry stays. */
const languageNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const other = locales.find((l) => l !== locale) ?? locale;
  const href = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`);

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className={buttonClass}
      onClick={(e) => {
        // Keep #inhalte so the mobile list stays open across the switch.
        if (!location.hash || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        router.push(href + location.hash);
      }}
    >
      {languageNames[other]}
    </Link>
  );
}
