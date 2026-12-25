"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { locales, type Locale } from "@/i18n/routing";

const languageNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

/** Click with a modifier key: the browser opens a new tab or window instead. */
export const opensElsewhere = (e: MouseEvent) =>
  e.metaKey || e.ctrlKey || e.shiftKey;

/**
 * Anchor of the home page section being read, or of the project open on the
 * stage, whatever the address says after scrolling. At the very top and on all other pages the address counts.
 */
function currentHash() {
  const sections = [...document.querySelectorAll("main > section")];
  // The last section may be too short to reach the upper part of the screen.
  const atEnd =
    scrollY > 0 &&
    scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
  const read = atEnd
    ? sections.at(-1)
    : sections.find((s) => s.getBoundingClientRect().bottom > innerHeight / 4);
  const hash = read?.id ? `#${read.id}` : location.hash;
  // On the stage the open project says more than the section around it.
  const openTab = document.querySelector("[role=tab][aria-selected=true]");
  return hash === "#projekte" && openTab ? `#${openTab.id}` : hash;
}

/** Link props to the same page in the other locale, at the same section. */
export function useLocaleSwitch(locale: Locale) {
  const pathname = usePathname();
  const router = useRouter();
  const other = locales.find((l) => l !== locale) ?? locale;
  const href = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`);

  return {
    href,
    hrefLang: other,
    onClick(e: MouseEvent) {
      // On launcher pages this keeps #inhalte, so the mobile list stays open.
      const hash = currentHash();
      if (!hash || opensElsewhere(e)) return;
      e.preventDefault();
      router.push(href + hash);
    },
  };
}

export function LocaleSwitch({
  locale,
  className,
}: {
  locale: Locale;
  className: string;
}) {
  const link = useLocaleSwitch(locale);
  return (
    <Link {...link} lang={link.hrefLang} className={className}>
      {languageNames[link.hrefLang]}
    </Link>
  );
}
