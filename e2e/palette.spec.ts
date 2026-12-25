import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { getContent } from "../src/content";
import { locales } from "../src/i18n/routing";

const dialog = (page: Page) => page.getByRole("dialog");
const search = (page: Page) => dialog(page).getByRole("combobox");
const option = (page: Page, name: string | RegExp) =>
  dialog(page).getByRole("option", { name });
const selected = (page: Page) =>
  dialog(page).getByRole("option", { selected: true });
const status = (page: Page) => dialog(page).getByRole("status").first();
const copyStatus = (page: Page) => dialog(page).getByRole("status").last();
const opener = (page: Page) =>
  page.getByRole("banner").getByRole("button", { name: /^(Suchen|Search)$/ });
const tab = (page: Page, name: string) => page.getByRole("tab", { name });

/** Repeats the shortcut until it works: right after loading, the page may not be hydrated yet. */
const openByKeys = (page: Page, shortcut = "Control+k") =>
  expect(async () => {
    await page.keyboard.press(shortcut);
    await expect(search(page)).toBeFocused({ timeout: 250 });
  }).toPass();

const openByButton = (page: Page) =>
  expect(async () => {
    await opener(page).click();
    await expect(dialog(page)).toBeVisible({ timeout: 250 });
  }).toPass();

/** Types a query and takes the first result. */
const choose = async (page: Page, query: string) => {
  await search(page).fill(query);
  await page.keyboard.press("Enter");
};

const pages = [
  "",
  "/surfcamp-booking/case-study",
  "/legal/imprint",
  "/legal/privacy",
];

for (const locale of locales) {
  for (const path of pages) {
    test(`/${locale}${path} opens by shortcut and button`, async ({ page }) => {
      await page.goto(`/${locale}${path}`);
      for (const shortcut of ["Meta+k", "Control+k"]) {
        await openByKeys(page, shortcut);
        await page.keyboard.press("Escape");
        await expect(dialog(page)).toBeHidden();
      }
      await openByButton(page);
      await expect(search(page)).toBeFocused();
    });

    for (const colorScheme of ["light", "dark"] as const) {
      test(`/${locale}${path} has no a11y violations when open (${colorScheme})`, async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.goto(`/${locale}${path}`);
        await openByKeys(page);
        for (const query of ["", "resurf", "xyzxyz"]) {
          await search(page).fill(query);
          const results = await new AxeBuilder({ page }).analyze();
          expect(results.violations, query).toEqual([]);
        }
      });
    }
  }
}

test("finds by accent-free words and technology, and announces the hits", async ({
  page,
}) => {
  await page.goto("/de");
  await openByKeys(page);
  await search(page).fill("uber mich");
  await expect(dialog(page).getByRole("option")).toHaveText([/^Über mich/]);
  await expect(status(page)).toHaveText("Treffer: 1");
  await search(page).fill("mistral");
  await expect(dialog(page).getByRole("option")).toHaveText([
    /KI-Übersetzer/,
    /KI-Übersetzer/,
  ]);
  await expect(status(page)).toHaveText("Treffer: 2");
  await search(page).fill("xyzxyz");
  await expect(dialog(page).getByRole("option")).toHaveCount(0);
  await expect(status(page)).toHaveText("Keine Treffer");
});

test("arrow keys choose, Enter opens, Escape closes", async ({ page }) => {
  await page.goto("/de");
  await openByKeys(page);
  await expect(selected(page)).toHaveText(/^Projekte/);
  await page.keyboard.press("ArrowDown");
  await expect(selected(page)).toHaveText(/^Arbeitsweise/);
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await expect(selected(page)).toHaveText(/^GitHub/);
  await expect(selected(page)).toBeInViewport();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(selected(page)).toHaveText(/^Über mich/);
  await expect(search(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toBeHidden();
  await expect(page).toHaveURL(/\/de#weg$/);
  await expect(page.locator("#weg")).toBeFocused();
  await expect(page.locator("#weg")).toBeInViewport();

  // A new search starts empty; Escape closes also with a query in the field.
  await openByKeys(page);
  await expect(search(page)).toHaveValue("");
  await search(page).fill("resurf");
  await page.keyboard.press("Escape");
  await expect(dialog(page)).toBeHidden();
});

test("focus stays inside and returns to where it was", async ({ page }) => {
  await page.goto("/de");
  await openByButton(page);
  const close = dialog(page).getByRole("button", { name: "Schliessen" });
  for (const stop of [close, search(page), close]) {
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
  }
  await page.keyboard.press("Shift+Tab");
  await expect(search(page)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(opener(page)).toBeFocused();

  await openByButton(page);
  await close.click();
  await expect(opener(page)).toBeFocused();

  // A click beside the palette closes it, too.
  await openByButton(page);
  await page.mouse.click(5, 5);
  await expect(dialog(page)).toBeHidden();
});

test("a project opens its tab on the stage, also the same one again", async ({
  page,
}) => {
  await page.goto("/de");
  await openByKeys(page);
  await choose(page, "layback");
  await expect(dialog(page)).toBeHidden();
  await expect(page).toHaveURL(/\/de#llm-booking$/);
  await expect(tab(page, "Layback Booking")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(tab(page, "Layback Booking")).toBeFocused();
  await expect(tab(page, "Layback Booking")).toBeInViewport();

  await tab(page, "ReSurf").click();
  await openByKeys(page);
  await choose(page, "layback");
  await expect(tab(page, "Layback Booking")).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

for (const path of ["/de/legal/imprint", "/de/surfcamp-booking/case-study"]) {
  test(`a project opens its tab from ${path}`, async ({ page }) => {
    await page.goto(path);
    await openByKeys(page);
    await choose(page, "mistral");
    await expect(page).toHaveURL(/\/de#ai-translator$/);
    await expect(tab(page, "KI-Übersetzer")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(tab(page, "KI-Übersetzer")).toBeFocused();
    await expect(tab(page, "KI-Übersetzer")).toBeInViewport();
  });
}

test("opens sections and case studies from another page", async ({ page }) => {
  await page.goto("/de/legal/privacy");
  await openByKeys(page);
  await choose(page, "kontakt");
  await expect(page).toHaveURL(/\/de#kontakt$/);
  await expect(page.locator("#kontakt")).toBeFocused();
  await expect(page.locator("#kontakt")).toBeInViewport();

  await openByKeys(page);
  await choose(page, "übersetzer case study");
  await expect(page).toHaveURL(/\/de\/ai-translator\/case-study$/);
  await expect(dialog(page)).toBeHidden();
  await expect(page.getByRole("main")).toBeFocused();
});

test("switches the language on the same page, at the same project", async ({
  page,
}) => {
  await page.goto("/de#llm-booking");
  await openByButton(page);
  await choose(page, "sprache");
  await expect(page).toHaveURL(/\/en#llm-booking$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(dialog(page)).toBeHidden();
  await expect(opener(page)).toBeFocused();
});

test("after a language switch the focus is where it was", async ({ page }) => {
  await page.goto("/de");
  await expect(async () => {
    await tab(page, "Layback Booking").click();
    await expect(tab(page, "Layback Booking")).toBeFocused({ timeout: 250 });
  }).toPass();
  await openByKeys(page);
  await choose(page, "sprache");
  await expect(page).toHaveURL(/\/en#llm-booking$/);
  await expect(tab(page, "Layback Booking")).toBeFocused();
});

test("the arrow keys still work after a click into the palette", async ({
  page,
}) => {
  await page.goto("/de");
  await openByKeys(page);
  await option(page, /^Theme wechseln/).click();
  await dialog(page)
    .getByRole("listbox")
    .click({ position: { x: 2, y: 2 } });
  await expect(search(page)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(selected(page)).toHaveText(/^E-Mail kopieren/);
});

test("switches the theme and stays open", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/de");
  await openByKeys(page);
  await choose(page, "dunkel");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(dialog(page)).toBeVisible();
});

test("copies the email address and says so", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/de");
  await openByKeys(page);
  await choose(page, "kopieren");
  await expect(copyStatus(page)).toHaveText("E-Mail kopieren: kopiert");
  await expect(option(page, /E-Mail kopieren/)).toContainText("kopiert");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    getContent("de").contact.email,
  );
});

test("says so when the email address cannot be copied", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("blocked"));
  });
  await page.goto("/de");
  await openByKeys(page);
  await choose(page, "kopieren");
  await expect(copyStatus(page)).toContainText("nicht möglich");
});

for (const locale of locales) {
  test(`/${locale} downloads the CV and links GitHub and LinkedIn`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await openByKeys(page);
    for (const [name, href] of [
      [/^GitHub/, /^https:\/\/github\.com\//],
      [/^LinkedIn/, /^https:\/\/www\.linkedin\.com\//],
    ] as const) {
      await expect(option(page, name)).toHaveAttribute("href", href);
      await expect(option(page, name)).toHaveAttribute("target", "_blank");
      await expect(option(page, name)).toHaveAttribute("rel", /noopener/);
    }
    const download = page.waitForEvent("download");
    await choose(page, "cv");
    expect((await download).suggestedFilename()).toBe(
      `tobias-roeske-cv-${locale}.pdf`,
    );
    await expect(dialog(page)).toBeHidden();
  });
}

test.describe("mobile", () => {
  test.use({ viewport: { width: 360, height: 700 }, hasTouch: true });

  test("works by touch", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/de");
    await expect(async () => {
      await opener(page).tap();
      await expect(dialog(page)).toBeVisible({ timeout: 250 });
    }).toPass();
    await option(page, /^Theme wechseln/).tap();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await dialog(page).getByRole("button", { name: "Schliessen" }).tap();
    await expect(dialog(page)).toBeHidden();

    await opener(page).tap();
    await option(page, /^ReSurf/)
      .first()
      .tap();
    await expect(dialog(page)).toBeHidden();
    await expect(page).toHaveURL(/#surfcamp-booking$/);
    await expect(tab(page, "ReSurf")).toBeInViewport();
  });
});
