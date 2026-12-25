import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/routing";
import { getCaseStudy, getCaseStudyHead, parseCaseStudy } from "./case-studies";
import { caseStudySlugs } from "./case-study-slugs";
import { findEntry, getEntries } from "./entries";
import { getContent } from "./index";
import { blockIds } from "./schema";

const valid = `## Problem

Text

## Meine Rolle

Text

## Stack

<Stack />

## Entscheidungen

### Eins

Text

### Zwei

Text

## Ergebnis

Text
`;

const parse = (source: string, workSample = false) =>
  parseCaseStudy(source, { locale: "de", workSample });

describe("getCaseStudy", () => {
  it("covers booking system, translator and theming work sample", () => {
    expect([...caseStudySlugs]).toEqual([
      "surfcamp-booking",
      "ai-translator",
      "theming-feature",
    ]);
  });

  for (const locale of locales) {
    for (const slug of caseStudySlugs) {
      it(`${slug} has every required block and 2–3 decisions in ${locale}`, () => {
        const study = getCaseStudy(locale, slug)!;
        expect(study.blocks).toEqual(
          blockIds.map((id) => getContent(locale).ui.caseStudy.blocks[id]),
        );
        expect(study.decisions.length).toBeGreaterThanOrEqual(2);
        expect(study.decisions.length).toBeLessThanOrEqual(3);
      });
    }
  }

  it("has the same number of decisions in every locale", () => {
    for (const slug of caseStudySlugs) {
      const [de, en] = locales.map((l) => getCaseStudy(l, slug)!.decisions);
      expect(en).toHaveLength(de!.length);
    }
  });

  it("returns undefined for entries without a case study", () => {
    expect(getCaseStudy("de", "llm-booking")).toBeUndefined();
    expect(getCaseStudy("de", "about")).toBeUndefined();
  });
});

describe("getCaseStudyHead", () => {
  it("carries the name and line of the stage and leads back to its tab", () => {
    for (const locale of locales) {
      const [resurf, , translator] = getContent(locale).home.stage.projects;
      for (const project of [resurf!, translator!]) {
        expect(getCaseStudyHead(locale, project.slug)).toMatchObject({
          title: project.name,
          subtitle: project.title,
          backHref: `/${locale}#${project.slug}`,
        });
      }
    }
  });

  it("links the live site of ReSurf and the code of the translator", () => {
    expect(getCaseStudyHead("de", "surfcamp-booking").links).toEqual([
      { label: "Live ansehen", href: "https://laybackresurf.com" },
    ]);
    expect(getCaseStudyHead("de", "ai-translator").links).toEqual([
      {
        label: "GitHub",
        href: "https://github.com/tobiasroeske/ai-translator-kmu",
      },
    ]);
  });

  it("leads back to the stage if the project has no tab there", () => {
    expect(getCaseStudyHead("en", "theming-feature").backHref).toBe(
      "/en#projekte",
    );
  });
});

describe("parseCaseStudy", () => {
  it("accepts a complete case study", () => {
    expect(parse(valid).decisions).toEqual(["Eins", "Zwei"]);
  });

  it("rejects missing, empty, unknown and reordered blocks", () => {
    const role = "## Meine Rolle\n\nText\n\n";
    for (const bad of [
      valid.replace(role, ""),
      valid.replace(role, "## Meine Rolle\n\n"),
      valid.replace("## Meine Rolle", "## My role"),
      valid.replace(role, "").replace("## Problem", `${role}## Problem`),
      `Text before the first block\n\n${valid}`,
    ]) {
      expect(() => parse(bad)).toThrow();
    }
  });

  it("rejects a stack written by hand", () => {
    expect(() => parse(valid.replace("<Stack />", "React"))).toThrow(/Stack/);
  });

  it("rejects fewer than 2 or more than 3 decisions, and empty ones", () => {
    const two = "### Zwei\n\nText\n\n";
    for (const bad of [
      valid.replace(two, ""),
      valid.replace(two, `${two}### Drei\n\nText\n\n### Vier\n\nText\n\n`),
      valid.replace(two, "### Zwei\n\n"),
    ]) {
      expect(() => parse(bad)).toThrow(/decision/);
    }
  });

  it("rejects code, images and links in a work sample only", () => {
    for (const extra of [
      "```ts\nconst a = 1;\n```",
      "Mit `code` im Text",
      "![Screenshot](/x.png)",
      "[Repo](https://example.com)",
      "<Links />",
      '<img src="/x.png" />',
    ]) {
      const source = `${valid}\n${extra}\n`;
      expect(() => parse(source, true), extra).toThrow(/work sample/);
      expect(() => parse(source), extra).not.toThrow();
    }
  });
});

describe("case study address", () => {
  it("is set exactly on projects with a case study", () => {
    for (const locale of locales) {
      const linked = getEntries(locale).filter((e) => e.caseStudyHref);
      expect(linked.map((e) => e.slug)).toEqual([...caseStudySlugs]);
      expect(findEntry(locale, "ai-translator")?.caseStudyHref).toBe(
        `/${locale}/ai-translator/case-study`,
      );
    }
  });
});
