import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { locales } from "../src/i18n/routing";

const enabled = !!process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
/** Stands in for the Umami script, so nothing leaves the test. */
const stubUmami = (page: Page) =>
  page.route(/umami/, (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: "window.sent = []; window.umami = { track: (...event) => window.sent.push(event) };",
    }),
  );

test.beforeEach(({ page }) => stubUmami(page));

test("?via=test does not change the visible content", async ({ page }) => {
  for (const path of [
    "/de",
    "/en",
    "/de/legal/imprint",
    "/de/ai-translator/case-study",
  ]) {
    await page.goto(path);
    const plain = await page.locator("body").innerText();
    await page.goto(`${path}?via=test`);
    await expect(page).toHaveURL(/\?via=test$/);
    expect(await page.locator("body").innerText(), path).toBe(plain);
  }
});

test("an application link to / keeps its identifier", async ({ page }) => {
  await page.goto("/?via=test");
  await expect(page).toHaveURL(/\/de\?via=test$/);
});

test("sets no cookies", async ({ page, context }) => {
  await page.goto("/de?via=test");
  await page.getByRole("link", { name: "Impressum" }).click();
  await expect(page).toHaveURL(/\/legal\/imprint$/);
  expect(await context.cookies()).toEqual([]);
});

test("no tracking without a website id", async ({ page }) => {
  test.skip(enabled, "built with a website id");
  const foreign: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).hostname !== "localhost")
      foreign.push(request.url());
  });
  await page.goto("/de?via=test", { waitUntil: "networkidle" });
  expect(foreign).toEqual([]);
  await expect(page.locator("script[data-website-id]")).toHaveCount(0);
});

test.describe("events", () => {
  test.skip(!enabled, "built without a website id");
  const sent = (page: Page) =>
    page.evaluate(() => (window as unknown as { sent?: unknown[] }).sent);

  test("application link and case study, also on a direct visit", async ({
    page,
  }) => {
    await page.goto("/de/ai-translator/case-study?via=test");
    await expect
      .poll(() => sent(page))
      .toEqual([
        ["case-study-open", { slug: "ai-translator" }],
        ["application-link", { via: "test" }],
      ]);
    // Neither the other language nor going back counts again.
    const html = page.locator("html");
    await page.getByRole("link", { name: "English" }).click();
    await expect(html).toHaveAttribute("lang", "en");
    await page.goBack();
    await expect(html).toHaveAttribute("lang", "de");
    // Another case study does.
    await page.getByRole("link", { name: /Zurück zum Projekt/ }).click();
    await page.getByRole("tab", { name: "ReSurf" }).click();
    await page.getByRole("link", { name: "Case Study lesen" }).click();
    await expect
      .poll(async () => (await sent(page))?.slice(2))
      .toEqual([["case-study-open", { slug: "surfcamp-booking" }]]);
  });

  const cv = ["cv-download", { file: "/cv/tobias-roeske-cv-de.pdf" }];

  test("application link and CV download on the home page", async ({
    page,
  }) => {
    await page.goto("/de?via=test");
    const via = ["application-link", { via: "test" }];
    await expect.poll(() => sent(page)).toEqual([via]);
    const download = page.waitForEvent("download");
    await page.getByRole("link", { name: /CV/ }).click();
    await download;
    expect(await sent(page)).toEqual([via, cv]);
  });

  test("an application link to an old address is counted", async ({ page }) => {
    await page.goto("/de/skills?via=test");
    await expect(page).toHaveURL("/de?via=test#arbeit");
    await expect
      .poll(() => sent(page))
      .toEqual([["application-link", { via: "test" }]]);
  });

  test("nothing for tabs and demo on the stage", async ({ page }) => {
    await page.goto("/de?via=test");
    const via = ["application-link", { via: "test" }];
    await expect.poll(() => sent(page)).toEqual([via]);
    const stage = page.locator("#projekte");
    for (const name of [/^Weiter mit/, "Weiter zur Zahlung", "Jetzt buchen"]) {
      await stage.getByRole("button", { name }).click();
    }
    await expect(stage).toContainText("Gebucht für");
    await stage.getByRole("tab", { name: "KI-Übersetzer" }).click();
    await expect(page).toHaveURL(/#ai-translator$/);
    expect(await sent(page)).toEqual([via]);
  });

  test("palette results and actions, never the query or plain navigation", async ({
    page,
  }) => {
    await page.goto("/de");
    await expect.poll(() => sent(page)).toEqual([]);
    await page
      .getByRole("navigation", { name: "Abschnitte" })
      .getByRole("link", { name: "Kontakt" })
      .click();
    const opener = page.getByRole("button", { name: "Suchen", exact: true });
    const search = page.getByRole("dialog").getByRole("combobox");
    for (const query of ["mistral", "dunkel"]) {
      await expect(async () => {
        await opener.click();
        await expect(search).toBeVisible({ timeout: 250 });
      }).toPass();
      await search.fill(query);
      await page.keyboard.press("Enter");
    }
    expect(await sent(page)).toEqual([
      ["palette-use", { target: "ai-translator" }],
      ["palette-use", { target: "action-theme" }],
    ]);
  });
});

for (const locale of locales) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`/${locale} has imprint and privacy policy (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      const main = page.getByRole("main");
      for (const [path, title, text] of [
        [
          "imprint",
          /Impressum|Imprint/,
          /Luzern, Schweiz|Lucerne, Switzerland/,
        ],
        ["privacy", /Datenschutz|Privacy/, /Umami/],
      ] as const) {
        await page.goto(`/${locale}/legal/${path}`);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
        await expect(main).toContainText(text);
        await expect(main.locator("a[href^='mailto:']")).toBeVisible();
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations, path).toEqual([]);
      }
    });
  }

  test(`/${locale} legal pages fit a phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    for (const path of ["imprint", "privacy"]) {
      await page.goto(`/${locale}/legal/${path}`);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBe(320);
    }
  });
}
