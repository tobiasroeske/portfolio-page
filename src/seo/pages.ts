import type { Metadata } from "next";
import { getContent } from "@/content";
import { caseStudySlugs } from "@/content/case-study-slugs";
import { findEntry, getEntries, type Entry } from "@/content/entries";
import type { Content } from "@/content/schema";
import { defaultLocale, locales, type Locale } from "@/i18n/routing";

export const legalPages = ["imprint", "privacy"] as const;

/** One address of the site, the same in every locale. */
export type Page = {
  /** Without the locale: "" for the home page, otherwise with a leading slash. */
  path: string;
  title: string;
  description: string;
  /** False keeps the page out of search engines and the sitemap. */
  indexed: boolean;
};

export const ogImageSize = { width: 1200, height: 630 };

const ogLocales: Record<Locale, string> = { de: "de_CH", en: "en_US" };

const toSentences = (parts: string[]) =>
  parts.map((p) => (/[.!?]$/.test(p) ? p : `${p}.`)).join(" ");

function entryDescription({ meta }: Content, entry: Entry): string {
  switch (entry.slug) {
    case "about":
      return meta.description;
    case "education":
    case "skills":
    case "contact":
      return meta.descriptions[entry.slug];
    default:
      return toSentences([
        entry.subtitle,
        ...entry.paragraphs,
        ...entry.bullets,
      ]);
  }
}

/** Every page of the site with its texts for search engines and link previews. */
export function getPages(locale: Locale): Page[] {
  const content = getContent(locale);
  const { ui, meta, name, legal } = content;
  return [
    ...getEntries(locale).map((entry): Page => {
      const isHome = entry.slug === "about";
      return {
        path: isHome ? "" : `/${entry.slug}`,
        title: isHome ? meta.title : `${entry.title} – ${name}`,
        description: entryDescription(content, entry),
        indexed: true,
      };
    }),
    ...caseStudySlugs.map((slug): Page => {
      const entry = findEntry(locale, slug)!;
      const blocks = Object.values(ui.caseStudy.blocks).join(", ");
      return {
        path: `/${slug}/case-study`,
        title: `${entry.title} (${ui.caseStudy.label}) – ${name}`,
        description: toSentences([entry.subtitle, blocks]),
        indexed: true,
      };
    }),
    ...legalPages.map((page): Page => ({
      path: `/legal/${page}`,
      title: `${ui[page]} – ${name}`,
      description: legal[page].intro,
      indexed: false,
    })),
  ];
}

/** hreflang addresses of a page, relative to the site. */
export function getLanguages(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    "x-default": `/${defaultLocale}${path}`,
  };
}

export function getPageMetadata(locale: Locale, path: string): Metadata {
  const page = getPages(locale).find((p) => p.path === path);
  if (!page) throw new Error(`No page at "${path}"`);
  const { name, role } = getContent(locale);
  const { title, description } = page;
  const url = `/${locale}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: getLanguages(path) },
    openGraph: {
      type: "website",
      siteName: name,
      title,
      description,
      url,
      locale: ogLocales[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
      images: {
        url: `/${locale}/og.png`,
        ...ogImageSize,
        alt: `${name}, ${role}`,
      },
    },
    twitter: { card: "summary_large_image" },
    ...(!page.indexed && { robots: { index: false } }),
  };
}
