import { expect, test } from "@playwright/test";
import { locales } from "../src/i18n/routing";
import { getPages } from "../src/seo/pages";
import { siteUrl } from "../src/seo/site";

for (const locale of locales) {
  test(`/${locale} pages have title, description, alternates and preview image`, async ({
    page,
  }) => {
    for (const { path, title, description, indexed } of getPages(locale)) {
      const url = `/${locale}${path}`;
      await page.goto(url);
      await expect(page).toHaveTitle(title);
      const head = page.locator("head");
      const expected: Record<string, string> = {
        'meta[name="description"]': description,
        'meta[property="og:title"]': title,
        'meta[property="og:image"]': `${siteUrl}/${locale}/og.png`,
        'link[rel="canonical"]': siteUrl + url,
        'link[hreflang="de"]': `${siteUrl}/de${path}`,
        'link[hreflang="en"]': `${siteUrl}/en${path}`,
        'link[hreflang="x-default"]': `${siteUrl}/de${path}`,
      };
      for (const [selector, value] of Object.entries(expected)) {
        await expect(
          head.locator(selector),
          `${url} ${selector}`,
        ).toHaveAttribute(
          selector.startsWith("link") ? "href" : "content",
          value,
        );
      }
      await expect(head.locator('meta[name="robots"]')).toHaveCount(
        indexed ? 0 : 1,
      );
    }
  });
}

test("each locale has its own preview image", async ({ request }) => {
  const images = await Promise.all(
    locales.map(async (locale) => {
      const response = await request.get(`/${locale}/og.png`);
      expect(response.headers()["content-type"]).toBe("image/png");
      return response.body();
    }),
  );
  // Width and height from the PNG header.
  for (const image of images) {
    expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([
      1200, 630,
    ]);
  }
  expect(images[0]!.equals(images[1]!)).toBe(false);
});

test("robots.txt leads to a sitemap whose pages all exist", async ({
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]!);
  expect(urls.length).toBeGreaterThan(20);
  for (const url of urls) {
    const response = await request.get(url.replace(siteUrl, ""));
    expect(response.status(), url).toBe(200);
  }
});
