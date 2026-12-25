import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { locales } from "../src/i18n/routing";

const stage = (page: Page) => page.locator("section#projekte");
const tab = (page: Page, name: string) =>
  stage(page).getByRole("tab", { name, exact: true });
const panel = (page: Page) => stage(page).getByRole("tabpanel");

/** The agreed German texts, word for word as in the spec (#26). */
const agreed = [
  {
    slug: "surfcamp-booking",
    tab: "ReSurf",
    texts: [
      "Buchen in drei Schritten.",
      "Surfer schicken ein Video, Coach Michi zeigt ihnen im Call, was sie besser machen können. Dazwischen liegt alles, was nerven kann: Termine, Zahlung, Bestätigungen. Das erledigt die Plattform.",
      "Wer bucht, braucht drei Schritte. Wer coacht, pflegt Zeiten, Preise und Texte selbst und muss dafür niemanden anrufen, auch mich nicht. Die Seite ist live, auf Deutsch und Englisch.",
    ],
  },
  {
    slug: "llm-booking",
    tab: "Layback Booking",
    texts: [
      "Das Modell liest. Der Code rechnet.",
      "Gäste schreiben Anfragen, wie man eben schreibt: durcheinander, mit halben Angaben und Extrawünschen. Ein Sprachmodell macht daraus saubere Daten und einen Antwortentwurf. Preise und freie Betten berechnet normaler Code, denn dort darf niemand raten.",
      "Als Nächstes soll es den Wellenbericht lesen und den Coaches morgens einen Spot vorschlagen. Das Projekt entsteht gerade. Ich nutze es auch, um mein Python auszubauen und mehr Erfahrung mit LLMs in einer echten Anwendung zu sammeln.",
    ],
  },
  {
    slug: "ai-translator",
    tab: "KI-Übersetzer",
    texts: [
      "Ein Absatz passt nicht? Nur den neu.",
      "Eine Übersetzung ist selten komplett falsch. Meistens stört ein Absatz. Deshalb kann man hier genau diesen einen neu übersetzen lassen und der Rest bleibt stehen. Der Text läuft live ein, und dass er von einer KI kommt, steht immer dabei.",
      "Entstanden im Studium. Beim Entwickeln läuft das Sprachmodell auf meinem Rechner, online übernimmt ein europäischer Anbieter. Der Wechsel ist eine Einstellung.",
    ],
  },
];
const [resurf, booking, translator] = agreed as [
  (typeof agreed)[0],
  (typeof agreed)[0],
  (typeof agreed)[0],
];

async function expectOpen(page: Page, project: (typeof agreed)[0]) {
  await expect(tab(page, project.tab)).toHaveAttribute("aria-selected", "true");
  await expect(stage(page).getByRole("tab", { selected: true })).toHaveCount(1);
  await expect(panel(page)).toHaveCount(1);
  await expect(panel(page)).toHaveAccessibleName(project.tab);
  await expect(panel(page).getByRole("heading", { level: 2 })).toHaveText(
    project.texts[0]!,
  );
}

test("a click opens a project with the agreed texts", async ({ page }) => {
  await page.goto("/de");
  await expect(stage(page).getByRole("tab")).toHaveText(
    agreed.map((project) => project.tab),
  );
  await expectOpen(page, resurf);
  for (const project of [translator, booking, resurf]) {
    await tab(page, project.tab).click();
    await expectOpen(page, project);
    for (const text of project.texts) {
      await expect(panel(page).getByText(text, { exact: true })).toBeVisible();
    }
  }
});

test("arrow keys, Home and End move through the tabs", async ({ page }) => {
  await page.goto("/de");
  await tab(page, "ReSurf").focus();
  for (const [key, project] of [
    ["ArrowRight", booking],
    ["ArrowRight", translator],
    ["ArrowRight", resurf],
    ["ArrowLeft", translator],
    ["Home", resurf],
    ["End", translator],
  ] as const) {
    await page.keyboard.press(key);
    await expect(tab(page, project.tab)).toBeFocused();
    await expectOpen(page, project);
  }
  // Tab leaves the list instead of stopping at every tab.
  await page.keyboard.press("Tab");
  await expect(panel(page)).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(tab(page, "KI-Übersetzer")).toBeFocused();
});

test("all project texts are in the delivered HTML", async ({ request }) => {
  const html = await (await request.get("/de")).text();
  // Without scripts, so the texts count as markup and not as data.
  const markup = html.replace(/<script[\s\S]*?<\/script>/g, "");
  for (const { texts } of agreed) {
    for (const text of texts) expect(markup).toContain(text);
  }
});

test.describe("hash", () => {
  for (const locale of locales) {
    for (const [i, { slug }] of agreed.entries()) {
      test(`/${locale}#${slug} opens its tab`, async ({ page }) => {
        await page.goto(`/${locale}#${slug}`);
        const selected = stage(page).getByRole("tab").nth(i);
        await expect(selected).toHaveAttribute("aria-selected", "true");
        await expect(selected).toBeInViewport();
        await expect(
          panel(page).getByRole("heading", { level: 2 }),
        ).toBeInViewport();
      });
    }
  }

  test("follows a link on the same page and keeps the tab for other anchors", async ({
    page,
  }) => {
    // Once idle: while hydrating, Next.js resets a hash set in between.
    await page.goto("/de", { waitUntil: "networkidle" });
    await page.evaluate(() => (location.hash = "#ai-translator"));
    await expectOpen(page, translator);
    await page.getByRole("link", { name: "Projekte" }).click();
    await expect(page).toHaveURL(/#projekte$/);
    await expectOpen(page, translator);
  });

  test("the address follows the tab, so it can be shared", async ({ page }) => {
    await page.goto("/de?via=test");
    await tab(page, "Layback Booking").scrollIntoViewIfNeeded();
    const scroll = await page.evaluate(() => scrollY);
    await tab(page, "Layback Booking").click();
    await expect(page).toHaveURL(/\/de\?via=test#llm-booking$/);
    expect(await page.evaluate(() => scrollY)).toBe(scroll);
    await page.reload();
    await expectOpen(page, booking);
  });

  test("the open tab survives a language switch at the top of the page", async ({
    page,
  }) => {
    await page.goto("/de");
    await tab(page, "KI-Übersetzer").click();
    await page.getByRole("link", { name: "Projekte" }).click();
    await expect(page).toHaveURL(/#projekte$/);
    await page.evaluate(() => scrollTo(0, 0));
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en#ai-translator$/);
  });

  test("the open tab survives a language switch", async ({ page }) => {
    await page.goto("/de#projekte");
    await tab(page, "KI-Übersetzer").click();
    // By script: a real click would scroll to the header first.
    await page
      .getByRole("link", { name: "English" })
      .evaluate((link: HTMLElement) => link.click());
    await expect(page).toHaveURL(/\/en#ai-translator$/);
    await expect(stage(page).getByRole("tab").nth(2)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      panel(page).getByRole("heading", { level: 2 }),
    ).toBeInViewport();
  });
});

test.describe("ReSurf booking", () => {
  const button = (page: Page, name: string | RegExp) =>
    panel(page).getByRole("button", { name });
  const radio = (page: Page, name: string) =>
    panel(page).getByRole("radio", { name, exact: true });

  test("runs to the confirmation, back and from the start, without network", async ({
    page,
  }) => {
    await page.goto("/de", { waitUntil: "networkidle" });
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));

    await expect(panel(page)).toContainText("Beispieldaten");
    await expect(panel(page)).toContainText("Schritt 1 von 3");
    await radio(page, "Do 7.").check();
    await radio(page, "17:30").check();
    await button(page, "Weiter mit Do 7. Mai, 17:30 Uhr").click();

    await expect(panel(page)).toContainText("Schritt 2 von 3");
    await radio(page, "Advanced").check();
    await panel(page)
      .getByRole("textbox", { name: "Woran willst du arbeiten?" })
      .fill("Bottom Turn");
    await button(page, "Weiter zur Zahlung").click();

    await expect(panel(page)).toContainText("Schritt 3 von 3");
    await expect(panel(page)).toContainText("Do 7. Mai, 17:30 Uhr");
    await expect(panel(page)).toContainText("60 €");
    await radio(page, "Überweisung").check();

    // Back to the first step: every choice is still there.
    await button(page, "Zurück").click();
    await expect(radio(page, "Advanced")).toBeChecked();
    await expect(panel(page).getByRole("textbox")).toHaveValue("Bottom Turn");
    await button(page, "Zurück").click();
    await expect(radio(page, "Do 7.")).toBeChecked();
    await expect(button(page, "Zurück")).toHaveCount(0);
    await radio(page, "Fr 8.").check();
    await button(page, /^Weiter mit/).click();
    await button(page, "Weiter zur Zahlung").click();
    await expect(radio(page, "Überweisung")).toBeChecked();
    await button(page, "Jetzt buchen").click();

    await expect(panel(page)).toContainText("Fertig");
    await expect(panel(page)).toContainText(
      "Gebucht für Fr 8. Mai, 17:30 Uhr.",
    );
    await button(page, "Nochmal von vorn").click();
    await expect(panel(page)).toContainText("Schritt 1 von 3");
    await expect(radio(page, "Di 5.")).toBeChecked();
    await expect(radio(page, "11:00")).toBeChecked();
    expect(requests).toEqual([]);
  });

  test("works by keyboard alone and never loses the focus", async ({
    page,
  }) => {
    await page.goto("/de");
    const press = async (...keys: string[]) => {
      for (const key of keys) await page.keyboard.press(key);
    };
    const expectStep = async (text: string) => {
      const step = panel(page).getByRole("group", { name: text });
      await expect(step).toBeFocused();
    };
    await tab(page, "ReSurf").focus();
    await press("Tab", "Tab"); // panel, day
    await expect(radio(page, "Di 5.")).toBeFocused();
    await press("ArrowRight", "Tab", "ArrowLeft", "Tab");
    await expect(button(page, "Weiter mit Mi 6. Mai, 09:00 Uhr")).toBeFocused();
    await press("Enter");
    await expectStep("Schritt 2 von 3");
    await press("Tab", "Tab", "Tab");
    await expect(button(page, "Zurück")).toBeFocused();
    await press("Space");
    await expectStep("Schritt 1 von 3");
    await press("Tab", "Tab", "Tab", "Enter");
    await expectStep("Schritt 2 von 3");
    // Enter in the text field goes on, too.
    await press("Tab", "Tab", "Enter");
    await expectStep("Schritt 3 von 3");
    await press("Tab", "Tab", "Tab", "Enter");
    await expectStep("Fertig");
    await expect(panel(page)).toContainText(
      "Gebucht für Mi 6. Mai, 09:00 Uhr.",
    );
    await press("Tab", "Enter");
    await expectStep("Schritt 1 von 3");
  });

  test("keeps its state while another tab is open", async ({ page }) => {
    await page.goto("/de");
    await button(page, /^Weiter mit/).click();
    await tab(page, "Layback Booking").click();
    await expect(panel(page).getByRole("button")).toHaveCount(0);
    await tab(page, "ReSurf").click();
    await expect(panel(page)).toContainText("Schritt 2 von 3");
  });

  test("on a phone the text comes before the demo", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/de");
    const text = await panel(page).getByText(resurf.texts[2]!).boundingBox();
    const demo = await panel(page)
      .getByText("Videoanalyse buchen")
      .boundingBox();
    expect(demo!.y).toBeGreaterThan(text!.y + text!.height);
  });
});

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`states appear ${reducedMotion === "reduce" ? "at once with reduced motion" : "with a fade"}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/de", { waitUntil: "networkidle" });
    const animationsAfterClick = (
      name: string | RegExp,
      role: "tab" | "button",
    ) =>
      stage(page)
        .getByRole(role, { name })
        .evaluate(async (el: HTMLElement) => {
          // The pressed button may be gone afterwards.
          const section = el.closest("section")!;
          el.click();
          await new Promise(requestAnimationFrame);
          return section.getAnimations({ subtree: true }).length;
        });
    const expected = reducedMotion === "reduce" ? 0 : 1;
    expect(await animationsAfterClick(/^Weiter mit/, "button")).toBe(expected);
    expect(await animationsAfterClick("Layback Booking", "tab")).toBe(expected);
  });
}

for (const locale of locales) {
  test(`/${locale} fits three tabs in one row on a phone`, async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${locale}`);
      const boxes = await stage(page)
        .getByRole("tab")
        .evaluateAll((tabs) =>
          tabs.map((t) => {
            const { top, right, height } = t.getBoundingClientRect();
            const cut = t.scrollWidth > t.clientWidth;
            return { top, right, height, cut };
          }),
        );
      expect(new Set(boxes.map((b) => b.top)).size).toBe(1);
      expect(boxes.at(-1)!.right).toBeLessThanOrEqual(width - 20);
      expect(boxes.some((b) => b.cut)).toBe(false);
      expect(boxes[0]!.height).toBeGreaterThanOrEqual(44);
    }
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`/${locale} every tab is free of a11y violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(`/${locale}`);
      for (const i of [0, 1, 2]) {
        await stage(page).getByRole("tab").nth(i).click();
        const results = await new AxeBuilder({ page })
          .include("#projekte")
          .analyze();
        expect(results.violations).toEqual([]);
      }
    });

    test(`/${locale} every booking step is free of a11y violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(`/${locale}`);
      for (let step = 1; step <= 4; step++) {
        const results = await new AxeBuilder({ page })
          .include("#projekte")
          .analyze();
        expect(results.violations, `step ${step}`).toEqual([]);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(320);
        // The last button leads on, or after the confirmation back to the start.
        await panel(page).getByRole("button").last().click();
      }
      await expect(panel(page).getByRole("radio")).toHaveCount(8);
    });
  }
}
