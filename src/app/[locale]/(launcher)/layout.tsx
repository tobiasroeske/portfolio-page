import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { EntryList } from "@/components/EntryList";
import { LauncherShell } from "@/components/LauncherShell";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { PaletteButton } from "@/components/PaletteButton";
import { SkillSelectionProvider } from "@/components/SkillSelection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getContent } from "@/content";
import { cvHref } from "@/content/cv";
import { getPalette } from "@/content/palette";
import { resolveLocale } from "@/i18n/resolve-locale";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

/** The former structure of the site; its pages stay at their addresses until #33. */
export default async function LauncherLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  const { ui } = content;

  return (
    <div
      className={`${mono.variable} mx-auto flex min-h-dvh max-w-[1180px] flex-col px-4 py-3 md:h-dvh`}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <p className="text-[1.05rem] font-semibold tracking-[-0.02em]">
            <Link href={`/${locale}`}>{content.name}</Link>
          </p>
          <p className="text-mute text-[13px]">
            {content.role} · {content.location}
          </p>
          <p className="text-mute text-[13px]">
            <span
              aria-hidden="true"
              className="bg-ok mr-1.5 inline-block size-[7px] rounded-full"
            />
            {content.availability}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <PaletteButton label={ui.palette.open} className={buttonClass} />
          <a href={cvHref(locale)} download className={buttonClass}>
            {ui.cv}
          </a>
          <Link href={`/${locale}/contact`} className={buttonClass}>
            {ui.contact}
          </Link>
          <ThemeToggle className={buttonClass}>{ui.theme}</ThemeToggle>
          <LocaleSwitch locale={locale} className={buttonClass} />
        </div>
      </header>
      <SkillSelectionProvider>
        <LauncherShell
          nav={
            <nav
              id="inhalte"
              aria-label={ui.navLabel}
              className="border-line hidden min-h-0 flex-col group-data-[list=true]:flex md:flex md:border-r"
            >
              <EntryList
                groups={getPalette(locale)}
                locale={locale}
                labels={ui.palette}
              />
              <ul
                aria-label={ui.legalNav}
                className="border-line text-mute flex gap-4 border-t px-3.5 py-2 font-mono text-[11px]"
              >
                <li>
                  <Link
                    href={`/${locale}/legal/imprint`}
                    className="hover:text-fg"
                  >
                    {ui.imprint}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/legal/privacy`}
                    className="hover:text-fg"
                  >
                    {ui.privacy}
                  </Link>
                </li>
              </ul>
            </nav>
          }
        >
          {children}
        </LauncherShell>
      </SkillSelectionProvider>
    </div>
  );
}

const buttonClass =
  "rounded-md border border-line bg-panel px-2.5 py-1 text-[13px] hover:border-accent";
