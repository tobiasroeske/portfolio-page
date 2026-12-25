import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { getContent } from "../src/content";
import { locales } from "../src/i18n/routing";

const h1 = (page: Page) => page.getByRole("heading", { level: 1 });
const header = (page: Page) => page.getByRole("banner");
const footer = (page: Page) => page.getByRole("contentinfo");

/** The agreed German texts, word for word as in the spec (#26). */
const agreed = {
  hero: [
    "Ich baue Web-Apps, die man auch in zwei Jahren noch gern anfasst.",
    "Ich bin Tobias, Fullstack-Entwickler in der Zentralschweiz. Ich arbeite vor allem mit React und TypeScript, und mir ist wichtig, dass Code verständlich bleibt, wenn das Projekt wächst.",
  ],
  arbeit: [
    "Die nächste Änderung soll auch noch leicht sein.",
    "Schnell sein ist gut. Noch besser ist es, wenn die nächste Änderung auch schnell geht. Darum schreibe ich Tests und baue Module, die viel erledigen und nach aussen wenig verlangen. Die Komplexität bleibt drinnen, die Schnittstelle bleibt einfach.",
    "Am meisten gelernt habe ich bei Umbauten: ein altes Modul so umbauen, dass man es wieder ändern kann, ohne alles drumherum zu verstehen. Oder zwei Systeme verbinden, die möglichst wenig voneinander wissen.",
    "Und ich lerne weiter, gerade vor allem, wie KI beim Entwickeln wirklich hilft und wo man ihr besser auf die Finger schaut.",
    "Stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Playwright, Vitest, Docker",
  ],
  weg: [
    "Vom Surfcamp zur Software",
    "Bevor ich Software gebaut habe, habe ich ein Surfcamp in Galicien geleitet. Da lernt man, Probleme schnell zu lösen, weil die Gäste schon vor der Tür stehen. Mit der Zeit habe ich mich immer mehr um die Technik gekümmert, und irgendwann war klar: Das ist der Teil, den ich jeden Tag machen will.",
    "Also habe ich ihn zum Beruf gemacht. Angefangen habe ich bei einer Social-Plattform für Gamer, heute entwickle ich bei easylearn Lernsoftware für Unternehmen. Nebenher studiere ich Wirtschaftsinformatik.",
  ],
  kontakt: [
    "Lass uns reden.",
    "Über ein Projekt, eine technische Frage oder eine Idee, an der du gerade sitzt. Ich freue mich über jede Nachricht.",
  ],
};

test("/ redirects to /de", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
});

test("/de shows the agreed texts in order", async ({ page }) => {
  await page.goto("/de");
  await expect(h1(page)).toHaveText(agreed.hero[0]!);
  const main = page.getByRole("main");
  await expect(main.getByText(agreed.hero[1]!, { exact: true })).toBeVisible();
  for (const id of ["arbeit", "weg", "kontakt"] as const) {
    const section = page.locator(`section#${id}`);
    const [title, ...paragraphs] = agreed[id];
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(title!);
    for (const text of paragraphs) {
      await expect(section.getByText(text, { exact: true })).toBeVisible();
    }
  }
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Buchen in drei Schritten.",
    agreed.arbeit[0]!,
    agreed.weg[0]!,
    agreed.kontakt[0]!,
  ]);
});

test("/en shows every section with its own texts", async ({ page }) => {
  const { home } = getContent("en");
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(h1(page)).toHaveText(home.hero.title);
  await expect(page.locator("#arbeit")).toContainText("Stack: React, Next.js");
  await expect(page.locator("#weg")).toContainText("surf camp in Galicia");
  await expect(page.locator("#kontakt")).toContainText(home.contact.body);
});

for (const locale of locales) {
  test(`/${locale} header jumps to sections, and only to existing ones`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    const links = header(page).getByRole("navigation").getByRole("link");
    const hrefs = await links.evaluateAll((all) =>
      all.map((a) => a.getAttribute("href")),
    );
    expect(hrefs).toEqual(["#projekte", "#weg", "#kontakt"]);
    for (const [i, href] of hrefs.entries()) {
      await links.nth(i).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}${href}$`));
      await expect(
        page.locator(href!).getByRole("heading", { level: 2 }),
      ).toBeInViewport();
    }
  });

  test(`/${locale} sections can be linked directly`, async ({ page }) => {
    for (const id of ["projekte", "arbeit", "weg", "kontakt"]) {
      await page.goto("about:blank");
      await page.goto(`/${locale}#${id}`);
      await expect(
        page.locator(`#${id}`).getByRole("heading", { level: 2 }),
      ).toBeInViewport();
      await expect(h1(page)).not.toBeInViewport();
    }
  });

  test(`/${locale} shows the photo and leads to CV, contact and legal pages`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await expect(
      page.getByRole("main").getByRole("img", { name: /Tobias/ }),
    ).toBeInViewport();

    const contact = page.locator("#kontakt");
    const cv = contact.getByRole("link", { name: /CV/ });
    await expect(cv).toHaveAttribute(
      "href",
      `/cv/tobias-roeske-cv-${locale}.pdf`,
    );
    await expect(cv).toHaveAttribute("download");
    await expect(contact.locator("a[href^='mailto:']")).toBeVisible();
    for (const [name, href] of [
      ["GitHub", /^https:\/\/github\.com\//],
      ["LinkedIn", /^https:\/\/www\.linkedin\.com\//],
    ] as const) {
      const link = contact.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }

    for (const [name, path] of [
      [/Impressum|Imprint/, "imprint"],
      [/Datenschutz|Privacy/, "privacy"],
    ] as const) {
      await footer(page).getByRole("link", { name }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/legal/${path}$`));
      await expect(h1(page)).toHaveText(name);
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`/${locale}$`));
    }
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`/${locale} has no a11y violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      for (const width of [1280, 390]) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`/${locale}`);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations, `${width}px`).toEqual([]);
      }
    });
  }

  test(`/${locale} never scrolls sideways on a phone`, async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${locale}`);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
  });
}

test.describe("language switch", () => {
  const toEnglish = (page: Page) =>
    page.getByRole("link", { name: "English" }).click();

  test("keeps the linked section", async ({ page }) => {
    await page.goto("/de#weg");
    await toEnglish(page);
    await expect(page).toHaveURL(/\/en#weg$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.locator("#weg").getByRole("heading", { level: 2 }),
    ).toBeInViewport();
  });

  for (const id of ["weg", "kontakt"]) {
    test(`keeps the section that was scrolled to (${id})`, async ({ page }) => {
      // An older anchor in the address does not count: the visitor has moved on.
      await page.goto("/de#arbeit");
      await page
        .locator(`#${id}`)
        .evaluate((section) => section.scrollIntoView());
      // By script: a real click would scroll to the header first.
      await page
        .getByRole("link", { name: "English" })
        .evaluate((link: HTMLElement) => link.click());
      await expect(page).toHaveURL(new RegExp(`/en#${id}$`));
      await expect(
        page.locator(`#${id}`).getByRole("heading", { level: 2 }),
      ).toBeInViewport();
    });
  }

  test("stays at the top without a section", async ({ page }) => {
    await page.goto("/de");
    await toEnglish(page);
    await expect(page).toHaveURL(/\/en$/);
    await expect(h1(page)).toBeInViewport();
  });
});

test("the chosen theme survives a language switch", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/de");
  const html = page.locator("html");
  await expect(async () => {
    await header(page).getByRole("button", { name: "Theme wechseln" }).click();
    await expect(html).toHaveAttribute("data-theme", "dark", { timeout: 250 });
  }).toPass();
  await page.getByRole("link", { name: "English" }).click();
  await expect(html).toHaveAttribute("lang", "en");
  await expect(html).toHaveAttribute("data-theme", "dark");
  // Also when the choice was stored by an earlier visit.
  await page.reload();
  await page.getByRole("link", { name: "Deutsch" }).click();
  await expect(html).toHaveAttribute("lang", "de");
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("theme follows the system, toggles and persists without flash", async ({
  page,
}) => {
  const bg = () =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const light = "rgb(219, 234, 244)";
  const dark = "rgb(10, 20, 28)";
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/de");
  expect(await bg()).toBe(dark);
  await page.emulateMedia({ colorScheme: "light" });
  expect(await bg()).toBe(light);

  await header(page).getByRole("button", { name: "Theme wechseln" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await bg()).toBe(dark);
  // Every background from the first one on: the stored choice wins before paint.
  await page.addInitScript(() => {
    const seen: string[] = [];
    Object.assign(window, { seen });
    const look = () => {
      if (document.body)
        seen.push(getComputedStyle(document.body).backgroundColor);
      requestAnimationFrame(look);
    };
    look();
  });
  await page.reload();
  await expect
    .poll(() =>
      page.evaluate(() => (window as unknown as { seen: string[] }).seen),
    )
    .toContain(dark);
  const seen = await page.evaluate(
    () => (window as unknown as { seen: string[] }).seen,
  );
  expect(new Set(seen)).toEqual(new Set([dark]));
});

test("the font is Geist, served from this site", async ({ page }) => {
  const foreign: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).hostname !== "localhost")
      foreign.push(request.url());
  });
  await page.goto("/de", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts]
      .filter((font) => font.status === "loaded")
      .map((font) => font.family.replaceAll('"', "")),
  );
  expect(new Set(loaded)).toEqual(new Set(["Geist"]));
  expect(
    await h1(page).evaluate((el) => getComputedStyle(el).fontFamily),
  ).toMatch(/^"?Geist/);
  expect(foreign.filter((url) => !url.includes("umami"))).toEqual([]);
});
