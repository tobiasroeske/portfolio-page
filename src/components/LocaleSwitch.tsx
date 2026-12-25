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
 * Anchor of the section being read. The address may be out of date after
 * scrolling, so it only counts while its section is in view or, as at the very
 * top, no other one is.
 */
function currentHash() {
  const line = innerHeight / 4;
  const { hash } = location;
  const sections = [...document.querySelectorAll("main > section")];
  const linked = sections.find((s) => s.id && `#${s.id}` === hash);
  if (linked) {
    const { top, bottom } = linked.getBoundingClientRect();
    if (top < innerHeight && bottom > line) return hash;
  }
  const read = sections.find((s) => s.getBoundingClientRect().bottom > line);
  return read?.id ? `#${read.id}` : hash;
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
