import Link from "next/link";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { LocaleSwitch } from "./LocaleSwitch";
import { PaletteButton } from "./PaletteButton";
import { ThemeToggle } from "./ThemeToggle";

const buttonClass =
  "bg-search inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] px-3 text-[15px] max-sm:min-w-11 sm:px-4 hover:underline";

/** Header of the home page and the case studies. On a phone the navigation takes a row of its own. */
export function SiteHeader({
  locale,
  onHomePage = false,
}: {
  locale: Locale;
  /** The section links then only scroll. */
  onHomePage?: boolean;
}) {
  const { name, ui, home } = getContent(locale);
  const sectionBase = onHomePage ? "" : `/${locale}`;
  return (
    <header className="px-gutter flex flex-wrap items-center gap-x-2 gap-y-3 py-5 sm:gap-x-6">
      <p className="mr-auto text-lg font-bold">
        {onHomePage ? (
          name
        ) : (
          <Link href={`/${locale}`} className={linkClass}>
            {name}
          </Link>
        )}
      </p>
      <nav aria-label={home.nav.label} className="max-sm:order-last">
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <Link href={`${sectionBase}#projekte`} className={linkClass}>
              {home.nav.projects}
            </Link>
          </li>
          <li>
            <Link href={`${sectionBase}#weg`} className={linkClass}>
              {home.nav.about}
            </Link>
          </li>
          <li>
            <Link href={`${sectionBase}#kontakt`} className={linkClass}>
              {home.nav.contact}
            </Link>
          </li>
        </ul>
      </nav>
      <div className="flex gap-2">
        <PaletteButton label={ui.palette.open} className={buttonClass} />
        <LocaleSwitch locale={locale} className={buttonClass} />
        <ThemeToggle label={ui.theme} className={buttonClass}>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 fill-current"
          >
            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm0 2v12A6 6 0 0 1 8 2Z" />
          </svg>
        </ThemeToggle>
      </div>
    </header>
  );
}

const linkClass = "inline-flex min-h-11 items-center hover:underline";
