import Link from "next/link";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { textLinkClass } from "./text-link";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { name, ui, home } = getContent(locale);
  return (
    <footer className="px-gutter flex flex-wrap items-center justify-between gap-x-6 py-3 text-sm">
      <p>
        {name}, {home.region}
      </p>
      <nav aria-label={ui.legalNav}>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <Link href={`/${locale}/legal/imprint`} className={textLinkClass}>
              {ui.imprint}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/legal/privacy`} className={textLinkClass}>
              {ui.privacy}
            </Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
