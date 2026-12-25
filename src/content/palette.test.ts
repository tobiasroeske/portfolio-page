import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/routing";
import { caseStudySlugs } from "./case-study-slugs";
import { cvHref } from "./cv";
import { entryHref, getEntries } from "./entries";
import { getContent } from "./index";
import { getCommandPalette, getPalette } from "./palette";
import { filterPalette } from "./palette-filter";

const ids = (query: string, locale: (typeof locales)[number] = "de") =>
  filterPalette(getPalette(locale), query).flatMap((g) =>
    g.items.map((i) => i.id),
  );

describe("getPalette", () => {
  it("contains every entry and every case study, derived from the content", () => {
    for (const locale of locales) {
      const hrefs = getPalette(locale).flatMap((g) =>
        g.items.flatMap((i) => (i.kind === "entry" ? [i.href] : [])),
      );
      expect(hrefs.toSorted()).toEqual(
        [
          ...getEntries(locale).map((e) => entryHref(locale, e)),
          ...caseStudySlugs.map((s) => `/${locale}/${s}/case-study`),
        ].toSorted(),
      );
    }
  });

  it("ends with the actions: language, theme, mail, CV, LinkedIn, GitHub", () => {
    for (const locale of locales) {
      const actions = getPalette(locale).at(-1)!;
      expect(actions.id).toBe("actions");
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

  it("has unique ids", () => {
    const all = getPalette("de").flatMap((g) => g.items.map((i) => i.id));
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("filterPalette", () => {
  it("shows the plain list without a query; case studies only appear in a search", () => {
    for (const query of ["", "   "]) {
      expect(ids(query)).toContain("ai-translator");
      expect(ids(query)).toContain("action-theme");
      expect(ids(query)).not.toContain("ai-translator-case-study");
    }
    expect(ids("translator")).toEqual([
      "ai-translator",
      "ai-translator-case-study",
    ]);
    expect(ids("case study")).toEqual(
      caseStudySlugs.map((s) => `${s}-case-study`),
    );
  });

  it("drops groups without a match", () => {
    expect(
      filterPalette(getPalette("de"), "monitoring").map((g) => g.id),
    ).toEqual(["projects"]);
    expect(filterPalette(getPalette("de"), "xyzxyz")).toEqual([]);
  });

  it("ignores case, accents and word order", () => {
    expect(ids("UBER MICH")).toEqual(["about"]);
    expect(ids("grunder")).toEqual(["layback-surfcamp"]);
    expect(ids("developer junior")).toEqual(["junior-developer"]);
  });

  it("also finds entries by organisation, technology and group", () => {
    expect(ids("joypix")).toEqual(["joypix"]);
    expect(ids("grafana")).toEqual(["monitoring-dashboard"]);
    // Skills are linked to stations and projects.
    expect(ids("vitest")).toEqual(["junior-developer"]);
    expect(ids("werdegang")).toHaveLength(getContent("de").timeline.length);
  });

  it("finds actions by common words in both locales", () => {
    expect(ids("sprache")).toEqual(["action-locale"]);
    expect(ids("language", "en")).toEqual(["action-locale"]);
    for (const locale of locales) {
      expect(ids("dark", locale)).toContain("action-theme");
      for (const word of ["mail", "email", "e-mail"])
        expect(ids(word, locale)).toContain("action-copy-email");
      expect(ids("download", locale)).toContain("action-cv");
    }
  });
});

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
        all(locale).flatMap((i) => (i.kind === "entry" ? [i.href] : [])),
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
      expect(groups.at(-1)).toEqual(getPalette(locale).at(-1));
    }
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
