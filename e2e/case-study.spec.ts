import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { caseStudySlugs } from "../src/content/case-study-slugs";
import { locales } from "../src/i18n/routing";

const nav = (page: Page) =>
  page.getByRole("navigation", { name: /Inhalte|Contents/ });
const h1 = (page: Page) => page.getByRole("heading", { level: 1 });

test("card opens the case study and both ways back work", async ({ page }) => {
  await page.goto("/de/ai-translator");
  const open = page.getByRole("link", { name: "Case Study lesen" });
  await open.click();
  await expect(page).toHaveURL(/\/de\/ai-translator\/case-study$/);
  await expect(h1(page)).toHaveText("AI Translator KMU");
  await expect(
    page.locator("article").getByRole("heading", { level: 2 }),
  ).toHaveText([
    "Problem",
    "Meine Rolle",
    "Stack",
    "Entscheidungen",
    "Ergebnis",
  ]);
  await expect(nav(page).locator("a[aria-current]")).toHaveAttribute(
    "href",
    "/de/ai-translator",
  );

  await page.getByRole("link", { name: "Zur Projektkarte" }).click();
  await expect(page).toHaveURL(/\/de\/ai-translator$/);
  await open.click();
  await expect(page).toHaveURL(/case-study$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/de\/ai-translator$/);
  await expect(open).toBeVisible();
});

test("the title moves from card to case study by view transition", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const seen: string[] = [];
    Object.assign(window, { seen });
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (arg) => {
      const transition = start(arg);
      void transition.ready.then(() => {
        for (const a of document.getAnimations()) {
          const { pseudoElement } = a.effect as KeyframeEffect;
          if (pseudoElement) seen.push(pseudoElement);
        }
      });
      return transition;
    };
  });
  const moved = () =>
    page.evaluate(() =>
      (window as unknown as { seen: string[] }).seen
        .splice(0)
        .some((p) => /^::view-transition-group\((?!root)/.test(p)),
    );
  await page.goto("/de/surfcamp-booking");
  await page.getByRole("link", { name: "Case Study lesen" }).click();
  await expect(page).toHaveURL(/case-study$/);
  await expect.poll(moved).toBe(true);
  await page.getByRole("link", { name: "Zur Projektkarte" }).click();
  await expect(page).toHaveURL(/surfcamp-booking$/);
  await expect.poll(moved).toBe(true);
});

test("language switch keeps the case study", async ({ page }) => {
  await page.goto("/de/theming-feature/case-study");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/theming-feature\/case-study$/);
  await expect(page.getByRole("heading", { name: "My role" })).toBeVisible();
});

test("the work sample shows no code, images or external links", async ({
  page,
}) => {
  for (const locale of locales) {
    await page.goto(`/${locale}/theming-feature/case-study`);
    await expect(h1(page)).toBeVisible();
    await expect(
      page.locator("article").locator("code, pre, img, a[href^=http]"),
    ).toHaveCount(0);
  }
});

test("projects without a case study have no link and no page", async ({
  page,
}) => {
  await page.goto("/de/llm-booking");
  await expect(page.getByRole("link", { name: /Case Study/ })).toHaveCount(0);
  const response = await page.goto("/de/llm-booking/case-study");
  expect(response?.status()).toBe(404);
});

for (const locale of locales) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`/${locale} case studies have no a11y violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      for (const slug of caseStudySlugs) {
        await page.goto(`/${locale}/${slug}/case-study`);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations, slug).toEqual([]);
      }
    });
  }
}
