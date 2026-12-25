import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { locales } from "../src/i18n/routing";

const nav = (page: Page) =>
  page.getByRole("navigation", { name: /Inhalte|Contents/ });
const search = (page: Page) => nav(page).getByRole("searchbox");
const h1 = (page: Page) => page.getByRole("heading", { level: 1 });
const entries = (page: Page) => page.locator("#palette-list a[href^='/de']");

/** Repeats the shortcut until it works: right after loading, the page may not be hydrated yet. */
const openPalette = (page: Page, shortcut = "Control+k") =>
  expect(async () => {
    await page.keyboard.press(shortcut);
    await expect(search(page)).toBeFocused({ timeout: 250 });
  }).toPass();

for (const shortcut of ["Meta+k", "Control+k"]) {
  test(`${shortcut} focuses the search and selects the old query`, async ({
    page,
  }) => {
    await page.goto("/de/skills");
    await openPalette(page, shortcut);
    await page.keyboard.type("react");
    await page.getByRole("main").focus();
    await page.keyboard.press(shortcut);
    await expect(search(page)).toBeFocused();
    await page.keyboard.type("grafana");
    await expect(search(page)).toHaveValue("grafana");
  });
}

test("search filters the list, announces results and Enter opens the first", async ({
  page,
}) => {
  await page.goto("/de/skills");
  await openPalette(page);
  await page.keyboard.type("grafana");
  await expect(entries(page)).toHaveText([/Monitoring Dashboard/]);
  await expect(nav(page).getByRole("status")).toContainText("Treffer: 1");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/de\/monitoring-dashboard$/);
  await expect(h1(page)).toHaveText("Monitoring Dashboard");
  // The search is over: full list again, keyboard goes on in the detail.
  await expect(search(page)).toHaveValue("");
  await expect(page.getByRole("main")).toBeFocused();
  expect(await entries(page).count()).toBeGreaterThan(10);
});

test("arrow keys choose, typing refines, Escape clears", async ({ page }) => {
  await page.goto("/de/skills");
  await openPalette(page);
  await page.keyboard.type("translato");
  await page.keyboard.press("ArrowDown");
  await expect(entries(page).nth(0)).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(search(page)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.type("r");
  await expect(search(page)).toBeFocused();
  await expect(search(page)).toHaveValue("translator");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(entries(page).nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/de\/ai-translator\/case-study$/);
  await expect(page.getByRole("main")).toBeFocused();

  await page.keyboard.press("Control+k");
  await page.keyboard.type("xyzxyz");
  await expect(nav(page).getByRole("status")).toHaveText("Keine Treffer");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/case-study$/);
  await page.keyboard.press("Escape");
  await expect(search(page)).toHaveValue("");
  await expect(search(page)).toBeFocused();
});

test("switches the language on the same entry and keeps the focus", async ({
  page,
}) => {
  await page.goto("/de/joypix");
  await openPalette(page);
  await page.keyboard.type("sprache");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/en\/joypix$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    nav(page).getByRole("link", { name: "Switch to German" }),
  ).toBeFocused();
});

test("switches the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/de/skills");
  await openPalette(page);
  await page.keyboard.type("dunkel");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the chosen theme survives a language switch", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/de/skills");
  await openPalette(page);
  await nav(page).getByRole("button", { name: "Theme wechseln" }).click();
  await nav(page).getByRole("link", { name: "Auf Englisch" }).click();
  await expect(page).toHaveURL(/\/en\/skills$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  // Also when the choice was stored by an earlier visit.
  await page.reload();
  await openPalette(page);
  await nav(page).getByRole("link", { name: "Switch to German" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("copies the email address and says so", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/de/skills");
  await openPalette(page);
  await nav(page).getByRole("button", { name: "E-Mail kopieren" }).click();
  await expect(nav(page).getByRole("status")).toHaveText(
    "E-Mail kopieren: kopiert",
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
    /^\S+@\S+$/,
  );
});

test("says so when the email address cannot be copied", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("blocked"));
  });
  await page.goto("/de/skills");
  await openPalette(page);
  await nav(page).getByRole("button", { name: "E-Mail kopieren" }).click();
  await expect(nav(page).getByRole("status")).toContainText("nicht möglich");
});

for (const locale of locales) {
  test(`/${locale} downloads the CV and links GitHub and LinkedIn`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/skills`);
    const download = page.waitForEvent("download");
    await nav(page).getByRole("link", { name: /CV/ }).click();
    expect((await download).suggestedFilename()).toBe(
      `tobias-roeske-cv-${locale}.pdf`,
    );
    for (const [name, href] of [
      ["GitHub", /^https:\/\/github\.com\//],
      ["LinkedIn", /^https:\/\/www\.linkedin\.com\//],
    ] as const) {
      const link = nav(page).getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`/${locale} search has no a11y violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(`/${locale}/skills`);
      await openPalette(page);
      for (const query of ["react", "e", "xyzxyz"]) {
        await search(page).fill(query);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations, query).toEqual([]);
      }
    });
  }
}

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 800 }, hasTouch: true });

  test("search and actions work by touch", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/de/skills");
    await page.getByRole("link", { name: /Alle Inhalte/ }).tap();
    await expect(search(page)).toBeInViewport();
    // The list replaces the detail here, and with it main and h1 (best practice, not WCAG).
    const results = await new AxeBuilder({ page })
      .disableRules(["landmark-one-main", "page-has-heading-one"])
      .analyze();
    expect(results.violations).toEqual([]);

    await nav(page).getByRole("button", { name: "Theme wechseln" }).tap();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    const download = page.waitForEvent("download");
    await nav(page).getByRole("link", { name: "CV herunterladen" }).tap();
    await download;
    await expect(nav(page)).toBeVisible();
    await nav(page).getByRole("link", { name: "Auf Englisch" }).tap();
    await expect(page).toHaveURL(/\/en\/skills#inhalte$/);
    await expect(nav(page)).toBeVisible();

    await search(page).tap();
    await search(page).fill("grafana");
    await nav(page).getByRole("link", { name: "Monitoring dashboard" }).tap();
    await expect(page).toHaveURL(/\/en\/monitoring-dashboard$/);
    await expect(nav(page)).toBeHidden();
    await expect(h1(page)).toBeVisible();
    await expect(page.getByRole("main")).toBeFocused();
  });

  test("the shortcut opens the list, browser back closes it", async ({
    page,
  }) => {
    await page.goto("/de/skills");
    await expect(nav(page)).toBeHidden();
    await openPalette(page);
    await page.keyboard.type("joypix");
    await expect(search(page)).toHaveValue("joypix");
    await page.goBack();
    await expect(nav(page)).toBeHidden();
  });

  test("opening an entry by arrow keys moves the focus to the detail", async ({
    page,
  }) => {
    await page.goto("/de/skills");
    await openPalette(page);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/de\/education$/);
    await expect(nav(page)).toBeHidden();
    await expect(page.getByRole("main")).toBeFocused();
  });

  test("the language switch keeps list and focus", async ({ page }) => {
    await page.goto("/de/skills");
    await openPalette(page);
    await page.keyboard.type("sprache");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/en\/skills#inhalte$/);
    await expect(
      nav(page).getByRole("link", { name: "Switch to German" }),
    ).toBeFocused();
  });

  test("browser back from an entry returns to the open list", async ({
    page,
  }) => {
    await page.goto("/de/skills");
    await page.getByRole("link", { name: /Alle Inhalte/ }).tap();
    await nav(page).getByRole("link", { name: "Ausbildung" }).tap();
    await expect(page).toHaveURL(/\/de\/education$/);
    await expect(nav(page)).toBeHidden();
    await page.goBack();
    await expect(page).toHaveURL(/\/de\/skills#inhalte$/);
    await expect(nav(page)).toBeVisible();
  });
});
