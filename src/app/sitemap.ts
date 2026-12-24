import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { getLanguages, getPages } from "@/seo/pages";
import { siteUrl } from "@/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    getPages(locale)
      .filter((page) => page.indexed)
      .map(({ path }) => ({
        url: `${siteUrl}/${locale}${path}`,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(getLanguages(path)).map(([lang, href]) => [
              lang,
              `${siteUrl}${href}`,
            ]),
          ),
        },
      })),
  );
}
