import { expect, test } from "@playwright/test";
import { locales } from "../src/i18n/routing";

/** Addresses of the former launcher and where each of them leads now. */
const moved = {
  "#weg": [
    "professional-developer",
    "junior-developer",
    "frontend-internship",
    "joypix",
    "layback-surfcamp",
    "education",
  ],
  "#arbeit": ["skills"],
  "#kontakt": ["contact"],
  "#surfcamp-booking": ["surfcamp-booking"],
  "#llm-booking": ["llm-booking"],
  "#ai-translator": ["ai-translator"],
  "#projekte": [
    "theming-feature",
    "theming-feature/case-study",
    "monitoring-dashboard",
  ],
};

for (const locale of locales) {
  test(`/${locale} old addresses redirect for good and keep ?via`, async ({
    request,
  }) => {
    for (const [hash, paths] of Object.entries(moved)) {
      for (const path of paths) {
        for (const query of ["", "?via=test"]) {
          const url = `/${locale}/${path}${query}`;
          const response = await request.get(url, { maxRedirects: 0 });
          expect(response.status(), url).toBe(308);
          expect(response.headers()["location"], url).toBe(
            `/${locale}${query}${hash}`,
          );
        }
      }
    }
  });

  test(`/${locale} an old project link opens its tab`, async ({ page }) => {
    await page.goto(`/${locale}/llm-booking?via=test`);
    await expect(page).toHaveURL(`/${locale}?via=test#llm-booking`);
    await expect(
      page.getByRole("tab", { name: "Layback Booking" }),
    ).toHaveAttribute("aria-selected", "true");
  });
}

test("unknown addresses are 404", async ({ page }) => {
  for (const path of ["/de/does-not-exist", "/de/llm-booking/case-study"]) {
    expect((await page.goto(path))?.status(), path).toBe(404);
  }
});
