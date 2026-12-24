import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { locales } from "../src/i18n/routing";

const nav = (page: Page) =>
  page.getByRole("navigation", { name: /Inhalte|Contents/ });

test("/ redirects to /de", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
});

test("unknown entries are 404", async ({ page }) => {
  expect((await page.goto("/de/does-not-exist"))?.status()).toBe(404);
});

for (const locale of locales) {
  test(`/${locale} opens About with header, grouped list and legal links`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByText("Tobias Roeske").first()).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      locale === "de" ? "Über mich" : "About me",
    );
    await expect(nav(page).locator('a[aria-current="page"]')).toHaveAttribute(
      "href",
      `/${locale}`,
    );
    await expect(nav(page).getByRole("heading", { level: 2 })).toHaveCount(6);
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: /CV/ })).toBeVisible();
    await expect(
      header.getByRole("link", { name: /Kontakt|Contact/ }),
    ).toBeVisible();
    await expect(header.getByRole("button")).toBeVisible();
    await expect(
      nav(page).getByRole("link", { name: /Impressum|Imprint/ }),
    ).toBeVisible();
    await nav(page)
      .getByRole("link", { name: /Datenschutz|Privacy/ })
      .click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/legal/privacy$`));
  });

  for (const scheme of ["light", "dark"] as const) {
    test(`/${locale} has no a11y violations (${scheme})`, async ({ page }) => {
      // Reduced motion: axe must not sample contrast mid cross-fade.
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      for (const path of [
        `/${locale}`,
        `/${locale}/professional-developer`,
        `/${locale}/surfcamp-booking`,
        `/${locale}/ai-translator`,
        `/${locale}/llm-booking`,
        `/${locale}/skills`,
      ]) {
        await page.goto(path);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations, path).toEqual([]);
      }
    });
  }
}

test("entry change by click updates detail, URL and back button", async ({
  page,
}) => {
  await page.goto("/de");
  await nav(page)
    .getByRole("link", { name: /^Frontend Developer 2024$/ })
    .click();
  await expect(page).toHaveURL(/\/de\/joypix$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Frontend Developer",
  );
  await page.goBack();
  await expect(page).toHaveURL(/\/de$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Über mich");
});

test("entry change by keyboard", async ({ page }) => {
  await page.goto("/de");
  await nav(page).locator('a[aria-current="page"]').focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/de\/professional-developer$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Professional Software Developer",
  );
  await nav(page).getByRole("link", { name: "Kontakt aufnehmen" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/de\/contact$/);
});

test("language switch keeps the entry", async ({ page }) => {
  await page.goto("/de/professional-developer");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/professional-developer$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Professional Software Developer",
  );
});

test("theme follows the system, toggles and persists without flash", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/de");
  const bg = () =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await bg()).toBe("rgb(250, 250, 251)");
  await page
    .locator("header")
    .getByRole("button", { name: "Theme wechseln" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await bg()).toBe("rgb(11, 12, 15)");
  await page.reload();
  // Set by the inline script before first paint, not after hydration.
  expect(
    await page.evaluate(() => document.documentElement.dataset.theme),
  ).toBe("dark");
  expect(await bg()).toBe("rgb(11, 12, 15)");
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test("detail first, 'Alle Inhalte' opens the list fullscreen", async ({
    page,
  }) => {
    await page.goto("/de");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Über mich",
    );
    await expect(nav(page)).toBeHidden();
    await page.getByRole("link", { name: /Alle Inhalte/ }).click();
    await expect(nav(page)).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeHidden();
    await nav(page).getByRole("link", { name: "Tech-Stack" }).click();
    await expect(page).toHaveURL(/\/de\/skills$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tech-Stack",
    );
    await expect(nav(page)).toBeHidden();
    await page.emulateMedia({ reducedMotion: "reduce" });
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});

test("detail fades in over about 150 ms on entry change only and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/de");
  const anim = () =>
    page.evaluate(() => {
      const el = document.querySelector(".view")!;
      const s = getComputedStyle(el);
      return { name: s.animationName, duration: s.animationDuration };
    });
  // The first load shows the content at once.
  expect((await anim()).name).toBe("none");
  await nav(page).getByRole("link", { name: "Tech-Stack" }).click();
  await expect(page).toHaveURL(/\/de\/skills$/);
  expect(await anim()).toEqual({ name: "view-in", duration: "0.15s" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await anim()).name).toBe("none");
});

test.describe("mobile list", () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test("stays open on language switch and closes when picking the current entry", async ({
    page,
  }) => {
    await page.goto("/de#inhalte");
    await expect(nav(page)).toBeVisible();
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en#inhalte$/);
    await expect(nav(page)).toBeVisible();
    await nav(page).getByRole("link", { name: "About me" }).click();
    await expect(nav(page)).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "About me",
    );
  });
});

for (const locale of locales) {
  test(`/${locale} About shows role, photo and education, contact links the locale CV`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await expect(
      page.getByRole("main").getByText("Fullstack Developer", { exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("main").getByRole("img")).toBeVisible();

    await nav(page)
      .getByRole("link", { name: /Ausbildung|Education/ })
      .click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/education$`));
    await expect(page.getByRole("main")).toContainText("IU");
    await expect(page.getByRole("main")).toContainText("Total TypeScript");

    await nav(page)
      .getByRole("link", { name: /Kontakt aufnehmen|Get in touch/ })
      .click();
    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(main.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(main.getByRole("link", { name: /CV/ })).toHaveAttribute(
      "href",
      `/cv/tobias-roeske-cv-${locale}.pdf`,
    );
  });
}

const stations = {
  de: [
    [
      "professional-developer",
      "Professional Software Developer",
      "04/2026 – heute",
    ],
    ["junior-developer", "Junior Frontend Developer", "07/2025 – 03/2026"],
    [
      "frontend-internship",
      "Frontend Developer (Praktikum)",
      "01/2025 – 06/2025",
    ],
    ["joypix", "Frontend Developer", "09/2024 – 03/2025"],
    ["layback-surfcamp", "Gründer & Geschäftsführer", "01/2019 – 04/2024"],
  ],
  en: [
    [
      "professional-developer",
      "Professional Software Developer",
      "04/2026 – present",
    ],
    ["junior-developer", "Junior Frontend Developer", "07/2025 – 03/2026"],
    [
      "frontend-internship",
      "Frontend Developer (Internship)",
      "01/2025 – 06/2025",
    ],
    ["joypix", "Frontend Developer", "09/2024 – 03/2025"],
    ["layback-surfcamp", "Founder & Managing Director", "01/2019 – 04/2024"],
  ],
} as const;

for (const locale of locales) {
  test(`/${locale} shows every station in the list and at its own address`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    const links = nav(page).locator('a[href^="/' + locale + '/"]');
    for (const [slug, role] of stations[locale]) {
      await expect(
        nav(page).locator(`a[href="/${locale}/${slug}"]`),
      ).toContainText(role);
    }
    expect(await links.count()).toBeGreaterThanOrEqual(5);
    for (const [slug, role, period] of stations[locale]) {
      await page.goto(`/${locale}/${slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(role);
      await expect(page.locator("article")).toContainText(period);
      await expect(page.locator("article li").first()).toBeVisible();
    }
  });
}

test("all projects are in the list and have a card; external links are safe", async ({
  page,
}) => {
  await page.goto("/de");
  const projects = [
    ["surfcamp-booking", "Buchungssystem Online-Surfschule"],
    ["ai-translator", "AI Translator KMU"],
    ["theming-feature", "Theming-Feature"],
    ["llm-booking", "LLM-Buchungssystem"],
    ["monitoring-dashboard", "Monitoring Dashboard"],
  ] as const;
  for (const [slug, title] of projects) {
    await expect(nav(page).locator(`a[href="/de/${slug}"]`)).toBeVisible();
    await page.goto(`/de/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    for (const link of await page.locator("article a[href^=http]").all()) {
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("target", "_blank");
    }
  }
  await page.goto("/de/surfcamp-booking");
  await expect(
    page.getByRole("link", { name: /Live ansehen/ }),
  ).toHaveAttribute("href", "https://laybackresurf.com");
  await page.goto("/de/theming-feature");
  await expect(page.locator("article a[href^=http]")).toHaveCount(0);
});

test.describe("skills", () => {
  const highlighted = (page: Page) =>
    nav(page)
      .locator("a[data-highlighted]")
      .evaluateAll((links) => links.map((l) => l.getAttribute("href")));

  test("click highlights the matching stations and projects", async ({
    page,
  }) => {
    await page.goto("/de/skills");
    const main = page.getByRole("main");
    const status = main.getByRole("status");
    await expect(status).toContainText("Wähle einen Skill");
    expect(await highlighted(page)).toEqual([]);

    const playwright = main.getByRole("button", { name: "Playwright" });
    await playwright.click();
    await expect(playwright).toHaveAttribute("aria-pressed", "true");
    await expect(status).toContainText("Playwright eingesetzt in");
    await expect(status.getByRole("link")).toHaveText([
      /Professional Software Developer/,
    ]);
    expect(await highlighted(page)).toEqual(["/de/professional-developer"]);

    await main.getByRole("button", { name: "Supabase" }).click();
    await expect(playwright).toHaveAttribute("aria-pressed", "false");
    await expect(status.getByRole("link")).toHaveCount(3);
    expect(await highlighted(page)).toEqual([
      "/de/layback-surfcamp",
      "/de/surfcamp-booking",
      "/de/ai-translator",
    ]);

    await status.getByRole("link", { name: /Buchungssystem Online/ }).click();
    await expect(page).toHaveURL(/\/de\/surfcamp-booking$/);
    await expect(nav(page).locator("a[data-highlighted]")).toHaveCount(0);
  });

  test("keyboard selects and clears a skill", async ({ page }) => {
    await page.goto("/en/skills");
    const button = page.getByRole("button", { name: "Playwright" });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("main").getByRole("status")).toContainText(
      "Playwright used in",
    );
    await page.keyboard.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await expect(nav(page).locator("a[data-highlighted]")).toHaveCount(0);
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`selection is accessible and static with reduced motion (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/de/skills");
      await page.getByRole("button", { name: "React" }).click();
      const link = nav(page).locator("a[data-highlighted]").first();
      await expect(link).toBeVisible();
      for (const el of [link, page.getByRole("button", { name: "React" })]) {
        await expect(el).toHaveCSS("transition-duration", "0s");
      }
      await expect(
        page.getByRole("main").getByRole("status").locator(".view"),
      ).toHaveCSS("animation-name", "none");
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
