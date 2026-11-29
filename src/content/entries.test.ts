import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/routing";
import { getContent } from "./index";
import { contentSchema } from "./schema";
import { entryHref, findEntry, getEntries, groupEntries } from "./entries";

describe("getEntries", () => {
  it("starts with About, which is the root entry", () => {
    for (const locale of locales) {
      const [first] = getEntries(locale);
      expect(first?.slug).toBe("about");
      expect(first?.group).toBe("start");
      expect(entryHref(locale, first!)).toBe(`/${locale}`);
    }
  });

  it("derives one entry per station and project, so the list grows with content", () => {
    for (const locale of locales) {
      const content = getContent(locale);
      const entries = getEntries(locale);
      const count = (g: string) => entries.filter((e) => e.group === g).length;
      expect(count("timeline")).toBe(content.timeline.length);
      expect(count("projects")).toBe(content.projects.length);
      expect(count("skills")).toBe(1);
      expect(count("contact")).toBe(1);
    }
  });

  it("uses the same slugs in every locale so the language switch keeps the entry", () => {
    const slugs = (l: (typeof locales)[number]) =>
      getEntries(l).map((e) => e.slug);
    expect(slugs("en")).toEqual(slugs("de"));
  });

  it("has unique slugs and addresses non-root entries under the locale", () => {
    const entries = getEntries("de");
    expect(new Set(entries.map((e) => e.slug)).size).toBe(entries.length);
    const station = entries.find((e) => e.group === "timeline")!;
    expect(entryHref("en", station)).toBe(`/en/${station.slug}`);
  });
});

describe("groupEntries", () => {
  it("orders groups Start, Werdegang, Projekte, Skills, Kontakt with localized labels", () => {
    const groups = groupEntries("de");
    expect(groups.map((g) => g.id)).toEqual([
      "start",
      "timeline",
      "projects",
      "skills",
      "contact",
    ]);
    expect(groups.map((g) => g.label)).toEqual([
      "Start",
      "Werdegang",
      "Projekte",
      "Skills",
      "Kontakt",
    ]);
    expect(groups.every((g) => g.entries.length > 0)).toBe(true);
  });
});

describe("findEntry", () => {
  it("finds by slug and returns undefined for unknown slugs", () => {
    expect(findEntry("de", "about")?.group).toBe("start");
    expect(findEntry("de", "nope")).toBeUndefined();
  });
});

describe("contentSchema slugs", () => {
  it("rejects reserved and duplicate slugs", () => {
    const base = structuredClone(getContent("de"));
    const clash = structuredClone(base);
    clash.projects[0]!.slug = "contact";
    expect(contentSchema.safeParse(clash).success).toBe(false);
    const dup = structuredClone(base);
    dup.projects[0]!.slug = dup.timeline[0]!.slug;
    expect(contentSchema.safeParse(dup).success).toBe(false);
    expect(contentSchema.safeParse(base).success).toBe(true);
  });

  it("derives the list hint from the structured start date", () => {
    const hints = getEntries("de")
      .filter((e) => e.group === "timeline")
      .map((e) => e.hint);
    expect(hints).toEqual(["2026", "2025", "2025", "2024", "2019"]);
  });
});
