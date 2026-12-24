import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { caseStudySlugs } from "@/content/case-study-slugs";
import { getEntries } from "@/content/entries";
import { locales } from "@/i18n/routing";
import { getPageMetadata, getPages } from "./pages";
import { resolveSiteUrl } from "./site";

const site = "https://portfolio-page-umber-six.vercel.app";

describe("getPages", () => {
  it("covers every entry, case study and legal page", () => {
    for (const locale of locales) {
      expect(getPages(locale)).toHaveLength(
        getEntries(locale).length + caseStudySlugs.length + 2,
      );
    }
  });

  it("has the same paths in every locale", () => {
    const paths = locales.map((l) => getPages(l).map((p) => p.path));
    expect(paths[1]).toEqual(paths[0]);
  });

  it("has a unique title and a unique, meaningful description per page", () => {
    for (const locale of locales) {
      const pages = getPages(locale);
      expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
      expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
      for (const { path, description, indexed } of pages) {
        if (!indexed) continue;
        expect(description.length, `${locale}${path}`).toBeGreaterThan(40);
      }
    }
  });

  it("describes a station by employer and tasks", () => {
    const joypix = getPages("en").find((p) => p.path === "/joypix")!;
    expect(joypix.title).toBe("Frontend Developer – Tobias Roeske");
    expect(joypix.description).toMatch(/^Joypix Inc\. · Remote \(USA\)\. /);
    expect(joypix.description).toContain("Next.js and Tailwind CSS");
  });
});

describe("case study pages", () => {
  it("are described by the problem they solve", () => {
    const page = getPages("en").find(
      (p) => p.path === "/ai-translator/case-study",
    )!;
    expect(page.description).toMatch(
      /^Small and medium-sized companies regularly write texts/,
    );
  });
});

describe("getPageMetadata", () => {
  it("links itself, every locale and the default locale", () => {
    expect(getPageMetadata("en", "/ai-translator/case-study")).toMatchObject({
      title: "AI Translator SME (Case study) – Tobias Roeske",
      alternates: {
        canonical: "/en/ai-translator/case-study",
        languages: {
          de: "/de/ai-translator/case-study",
          en: "/en/ai-translator/case-study",
          "x-default": "/de/ai-translator/case-study",
        },
      },
      openGraph: { url: "/en/ai-translator/case-study", locale: "en_US" },
    });
  });

  it("uses the image of the locale", () => {
    for (const locale of locales) {
      expect(getPageMetadata(locale, "").openGraph?.images).toMatchObject({
        url: `/${locale}/og.png`,
        width: 1200,
        height: 630,
      });
    }
  });

  it("keeps only the legal pages out of the index", () => {
    const hidden = getPages("de")
      .map((p) => p.path)
      .filter((path) => getPageMetadata("de", path).robots);
    expect(hidden).toEqual(["/legal/imprint", "/legal/privacy"]);
  });

  it("fails on a path that is not a page", () => {
    expect(() => getPageMetadata("de", "/nope")).toThrow("/nope");
  });
});

describe("sitemap and robots", () => {
  it("lists every indexable page in every locale with its alternates", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls).toHaveLength((getPages("de").length - 2) * locales.length);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.some((url) => url.includes("/legal/"))).toBe(false);
    expect(entries.find((e) => e.url === `${site}/en/skills`)).toEqual({
      url: `${site}/en/skills`,
      alternates: {
        languages: {
          de: `${site}/de/skills`,
          en: `${site}/en/skills`,
          "x-default": `${site}/de/skills`,
        },
      },
    });
  });

  it("allows crawling and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${site}/sitemap.xml`,
    });
  });
});

describe("resolveSiteUrl", () => {
  it("follows the production domain on Vercel", () => {
    expect(resolveSiteUrl("roeske.dev")).toBe("https://roeske.dev");
    expect(resolveSiteUrl(undefined)).toBe(site);
    expect(resolveSiteUrl("")).toBe(site);
  });
});
