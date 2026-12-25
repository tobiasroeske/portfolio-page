import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { locales } from "../src/i18n/routing";

const enabled = !!process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const nav = (page: Page) =>
  page.getByRole("navigation", { name: /Inhalte|Contents/ });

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
    "/de/skills",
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
    await nav(page).locator("a[href='/de/surfcamp-booking']").click();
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

  test("CV download from launcher header and contact page", async ({
    page,
  }) => {
    await page.goto("/de/contact");
    await expect.poll(() => sent(page)).toEqual([]);
    for (const place of [page.locator("header"), page.getByRole("main")]) {
      const download = page.waitForEvent("download");
      await place.getByRole("link", { name: /CV/ }).click();
      await download;
    }
    expect(await sent(page)).toEqual([cv, cv]);
  });

  test("palette results and actions, but not plain navigation", async ({
    page,
  }) => {
    await page.goto("/de/skills");
    await expect.poll(() => sent(page)).toEqual([]);
    await nav(page).getByRole("link", { name: "Ausbildung" }).click();
    await expect(page).toHaveURL(/\/de\/education$/);
    expect(await sent(page)).toEqual([]);

    await nav(page).getByRole("searchbox").fill("grafana");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/de\/monitoring-dashboard$/);
    await nav(page).getByRole("button", { name: "Theme wechseln" }).click();
    expect(await sent(page)).toEqual([
      ["palette-use", { target: "monitoring-dashboard" }],
      ["palette-use", { target: "action-theme" }],
    ]);
  });

  test("palette overlay: results and actions, never the query", async ({
    page,
  }) => {
    await page.goto("/de");
    await expect.poll(() => sent(page)).toEqual([]);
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
  test(`/${locale} has imprint and privacy policy`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${locale}/skills`);
    const main = page.getByRole("main");
    for (const [link, text] of [
      [/Impressum|Imprint/, /Luzern, Schweiz|Lucerne, Switzerland/],
      [/Datenschutz|Privacy/, /Umami/],
    ] as const) {
      await nav(page).getByRole("link", { name: link }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(link);
      await expect(main).toContainText(text);
      await expect(main.locator("a[href^='mailto:']")).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    }
  });
}

test("on mobile the legal pages lead back to the list", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/de/legal/privacy");
  await page.getByRole("link", { name: /Alle Inhalte/ }).click();
  await expect(nav(page)).toBeVisible();
});
