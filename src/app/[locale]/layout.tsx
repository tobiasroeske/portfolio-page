import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { CommandPalette } from "@/components/CommandPalette";
import { themeScript } from "@/components/theme-script";
import { getContent } from "@/content";
import { getCommandPalette } from "@/content/palette";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";
import { siteUrl } from "@/seo/site";
import "../globals.css";

export const dynamicParams = false;

// Downloaded at build time and served from this site.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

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

  return (
    <html lang={locale} className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="m-0">
        {children}
        <CommandPalette
          groups={getCommandPalette(locale)}
          locale={locale}
          labels={getContent(locale).ui.palette}
        />
        <Analytics />
      </body>
    </html>
  );
}
