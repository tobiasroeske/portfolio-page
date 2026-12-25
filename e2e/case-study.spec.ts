import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { caseStudySlugs } from "../src/content/case-study-slugs";
import { locales } from "../src/i18n/routing";

const h1 = (page: Page) => page.getByRole("heading", { level: 1 });
const tab = (page: Page, name: string) => page.getByRole("tab", { name });

const stageStudies = [
  {
    slug: "surfcamp-booking",
    name: "ReSurf",
    link: { de: "Live ansehen", en: "View live" },
    href: "https://laybackresurf.com",
  },
  {
    slug: "ai-translator",
    name: { de: "KI-Übersetzer", en: "AI Translator" },
    link: { de: "GitHub", en: "GitHub" },
    href: "https://github.com/tobiasroeske/ai-translator-kmu",
  },
] as const;

for (const locale of locales) {
  for (const study of stageStudies) {
    const name =
      typeof study.name === "string" ? study.name : study.name[locale];

    test(`/${locale}: the stage leads to ${name} and back to its tab`, async ({
      page,
    }) => {
      await page.goto(`/${locale}#${study.slug}`);
      // The address opens the tab only once the page is interactive.
      await expect(tab(page, name)).toHaveAttribute("aria-selected", "true");
      await page
        .getByRole("link", { name: /Case Study lesen|Read case study/ })
        .click();
      await expect(page).toHaveURL(`/${locale}/${study.slug}/case-study`);
      await expect(h1(page)).toHaveText(name);
      await expect(
        page.locator("article").getByRole("heading", { level: 2 }),
      ).toHaveText(
        locale === "de"
          ? ["Problem", "Meine Rolle", "Stack", "Entscheidungen", "Ergebnis"]
          : ["Problem", "My role", "Stack", "Decisions", "Outcome"],
      );
      await expect(
        page.locator("article").getByRole("link", { name: study.link[locale] }),
      ).toHaveAttribute("href", study.href);

      await page
        .getByRole("link", { name: /Zurück zum Projekt|Back to the project/ })
        .click();
      await expect(page).toHaveURL(`/${locale}#${study.slug}`);
      await expect(tab(page, name)).toHaveAttribute("aria-selected", "true");
      await expect(tab(page, name)).toBeInViewport();
    });
  }
}

test("the header leads from a case study to the sections of the home page", async ({
  page,
}) => {
  await page.goto("/de/ai-translator/case-study");
  await page
    .getByRole("navigation", { name: "Abschnitte" })
    .getByRole("link", { name: "Kontakt" })
    .click();
  await expect(page).toHaveURL("/de#kontakt");
  await page.goBack();
  await page.getByRole("banner").getByRole("link", { name: "Tobias" }).click();
  await expect(page).toHaveURL("/de");
});

test("language switch keeps the case study", async ({ page }) => {
  await page.goto("/de/surfcamp-booking/case-study");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL("/en/surfcamp-booking/case-study");
  await expect(page.getByRole("heading", { name: "My role" })).toBeVisible();
});

test("case studies fit a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const slug of caseStudySlugs) {
    await page.goto(`/de/${slug}/case-study`);
    await expect(h1(page)).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    expect(overflow, slug).toBeLessThanOrEqual(0);
  }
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
  await page.goto("/de#llm-booking");
  await expect(page.getByRole("tabpanel").getByRole("link")).toHaveCount(0);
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
