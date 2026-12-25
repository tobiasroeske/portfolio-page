import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/routing";
import { cvHref } from "./cv";
import { getContent } from "./index";
import { getCommandPalette } from "./palette";
import { filterPalette } from "./palette-filter";

describe("getCommandPalette", () => {
  const all = (locale: (typeof locales)[number]) =>
    getCommandPalette(locale).flatMap((g) => g.items);
  const found = (query: string, locale: (typeof locales)[number] = "de") =>
    filterPalette(getCommandPalette(locale), query).flatMap((g) =>
      g.items.map((i) => i.id),
    );

  it("lists sections, projects, case studies and then the actions", () => {
    for (const locale of locales) {
      const groups = getCommandPalette(locale);
      expect(groups.map((g) => g.id)).toEqual([
        "sections",
        "projects",
        "case-studies",
        "actions",
      ]);
      expect(
        all(locale).flatMap((i) => (i.kind === "place" ? [i.href] : [])),
      ).toEqual([
        ...["projekte", "arbeit", "weg", "kontakt"].map(
          (anchor) => `/${locale}#${anchor}`,
        ),
        ...["surfcamp-booking", "llm-booking", "ai-translator"].map(
          (slug) => `/${locale}#${slug}`,
        ),
        `/${locale}/surfcamp-booking/case-study`,
        `/${locale}/ai-translator/case-study`,
      ]);
    }
  });

  it("ends with the actions: language, theme, mail, CV, LinkedIn, GitHub", () => {
    for (const locale of locales) {
      const actions = getCommandPalette(locale).at(-1)!;
      expect(actions.items.map((i) => i.id)).toEqual([
        "action-locale",
        "action-theme",
        "action-copy-email",
        "action-cv",
        "action-linkedin",
        "action-github",
      ]);
      expect(actions.items).toContainEqual(
        expect.objectContaining({ kind: "download", href: cvHref(locale) }),
      );
      expect(actions.items).toContainEqual(
        expect.objectContaining({
          kind: "copy",
          text: getContent(locale).contact.email,
        }),
      );
    }
  });

  it("finds actions by common words in both locales", () => {
    expect(found("sprache")).toEqual(["action-locale"]);
    expect(found("language", "en")).toEqual(["action-locale"]);
    for (const locale of locales) {
      expect(found("dark", locale)).toContain("action-theme");
      for (const word of ["mail", "email", "e-mail"])
        expect(found(word, locale)).toContain("action-copy-email");
      expect(found("download", locale)).toContain("action-cv");
    }
  });

  it("ignores case and word order and drops groups without a match", () => {
    expect(found("STUDY case RESURF")).toEqual(["surfcamp-booking-case-study"]);
    expect(
      filterPalette(getCommandPalette("de"), "fastapi").map((g) => g.id),
    ).toEqual(["projects"]);
    expect(filterPalette(getCommandPalette("de"), "xyzxyz")).toEqual([]);
  });

  it("has unique ids and shows everything without a query", () => {
    const list = all("de").map((i) => i.id);
    expect(new Set(list).size).toBe(list.length);
    expect(found("")).toEqual(list);
  });

  it("finds sections by name and without accents", () => {
    expect(found("uber mich")).toEqual(["section-weg"]);
    expect(found("weg")).toContain("section-weg");
    expect(found("arbeitsweise")).toEqual(["section-arbeit"]);
    expect(found("about", "en")).toContain("section-weg");
  });

  it("finds projects and case studies by name and technology", () => {
    for (const locale of locales) {
      expect(found("resurf", locale)).toEqual([
        "surfcamp-booking",
        "surfcamp-booking-case-study",
      ]);
      expect(found("mistral", locale)).toEqual([
        "ai-translator",
        "ai-translator-case-study",
      ]);
      expect(found("fastapi", locale)).toEqual(["llm-booking"]);
    }
  });
});
