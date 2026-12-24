import type { Metadata } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { EntryList } from "@/components/EntryList";
import { LauncherShell } from "@/components/LauncherShell";
import { SkillSelectionProvider } from "@/components/SkillSelection";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { ThemeToggle, buttonClass } from "@/components/ThemeToggle";
import { themeScript } from "@/components/theme-script";
import { getContent } from "@/content";
import { cvHref } from "@/content/cv";
import { getPalette } from "@/content/palette";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";
import { siteUrl } from "@/seo/site";
import "../globals.css";

export const dynamicParams = false;

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { meta } = getContent(await resolveLocale(params));
  // Fallback for the 404 page; every page brings its own metadata.
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const content = getContent(locale);
  const { ui } = content;

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="m-0">
        <div className="mx-auto flex min-h-dvh max-w-[1180px] flex-col px-4 py-3 md:h-dvh">
          <header className="flex flex-wrap items-center justify-between gap-3 pb-3">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <p className="text-[1.05rem] font-semibold tracking-[-0.02em]">
                {content.name}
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
              <a href={cvHref(locale)} download className={buttonClass}>
                {ui.cv}
              </a>
              <Link href={`/${locale}/contact`} className={buttonClass}>
                {ui.contact}
              </Link>
              <ThemeToggle label={ui.theme} />
              <LocaleSwitch locale={locale} />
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
        <Analytics />
      </body>
    </html>
  );
}
