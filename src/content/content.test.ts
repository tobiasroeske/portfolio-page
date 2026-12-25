import { describe, expect, it } from "vitest";
import { getContent } from "./index";
import { contentSchema } from "./schema";
import { locales } from "@/i18n/routing";

function leafPaths(value: unknown, prefix = ""): string[] {
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, child]) =>
      leafPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

function getAtPath(value: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], value);
}

describe("getContent", () => {
  it("shows the name in every locale", () => {
    for (const locale of locales) {
      expect(getContent(locale).name).toBe("Tobias Roeske");
    }
  });

  it("has every text in de and en, and none is empty", () => {
    const de = getContent("de");
    const en = getContent("en");
    expect(leafPaths(en).sort()).toEqual(leafPaths(de).sort());
    for (const content of [de, en]) {
      for (const path of leafPaths(content)) {
        const text = getAtPath(content, path);
        expect(typeof text === "string" && text.trim().length > 0).toBe(true);
      }
    }
  });
});

describe("private data", () => {
  it("is left out", () => {
    const text = JSON.stringify(locales.map(getContent));
    expect(text).not.toMatch(/Telefon|phone|Geburts|birth|Note\b|grade|GPA/i);
  });
});

describe("stage", () => {
  it("shows ReSurf, Layback Booking and the AI translator, in this order", () => {
    for (const locale of locales) {
      const { projects } = getContent(locale).home.stage;
      expect(projects.map((p) => p.slug)).toEqual([
        "surfcamp-booking",
        "llm-booking",
        "ai-translator",
      ]);
    }
  });

  it("rejects a booking text that lost its placeholder", () => {
    const c = structuredClone(getContent("de"));
    c.home.stage.booking.done.title = "Gebucht.";
    expect(contentSchema.safeParse(c).success).toBe(false);
  });

  it("adds up the inquiry: every guest pays the price of the week", () => {
    for (const locale of locales) {
      const { read, calculate } = getContent(locale).home.stage.inquiry;
      const [guests, price] = calculate.week.value.match(/\d+/g)!.map(Number);
      expect(guests).toBe(read.guests.value.split(/ und | and /).length);
      expect(calculate.total.value).toContain(String(guests! * price!));
    }
  });

  it("names as many free beds in the reply as the code counted", () => {
    const inWords = { de: "drei Plätze", en: "three beds" };
    for (const locale of locales) {
      const { calculate, draft } = getContent(locale).home.stage.inquiry;
      expect(calculate.beds.value).toMatch(/^3\b/);
      expect(draft.reply).toContain(inWords[locale]);
    }
  });

  it("rejects a reply that no longer takes dates and price from the data", () => {
    for (const reply of ["Bis bald im {period}!", "Macht {total}."]) {
      const c = structuredClone(getContent("de"));
      c.home.stage.inquiry.draft.reply = reply;
      expect(contentSchema.safeParse(c).success).toBe(false);
    }
  });

  it("rejects a translation whose other version is the same", () => {
    const c = structuredClone(getContent("de"));
    const [paragraph] = c.home.stage.translator.paragraphs;
    paragraph.versions = [paragraph.versions[0]!, paragraph.versions[0]!];
    expect(contentSchema.safeParse(c).success).toBe(false);
  });
});
