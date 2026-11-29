import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { locales } from "../src/i18n/routing";

test("/ redirects to /de", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
});

for (const locale of locales) {
  test(`/${locale} shows the name and has no a11y violations`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tobias Roeske",
    );
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
