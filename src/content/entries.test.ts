import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/routing";
import { getContent } from "./index";
import { contentSchema } from "./schema";
import { cvHref } from "./cv";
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

describe("About, Education and Contact", () => {
  it("shows the role, interests and photo on About", () => {
    for (const locale of locales) {
      const about = findEntry(locale, "about")!;
      expect(about.eyebrow).toBe("Fullstack Developer");
      expect(about.paragraphs[0]).toBe(getContent(locale).about.interests);
      expect(about.photo?.alt).toBeTruthy();
    }
  });

  it("lists Education in the start group with every item", () => {
    for (const locale of locales) {
      const edu = findEntry(locale, "education")!;
      expect(edu.group).toBe("start");
      expect(edu.facts).toHaveLength(getContent(locale).education.items.length);
    }
  });

  it("links the CV of the current locale, mail, LinkedIn and GitHub from Contact", () => {
    for (const locale of locales) {
      const hrefs = findEntry(locale, "contact")!.links.map((l) => l.href);
      expect(hrefs).toContain(cvHref(locale));
      expect(hrefs.some((h) => h.startsWith("mailto:"))).toBe(true);
      expect(hrefs.some((h) => h.includes("linkedin.com"))).toBe(true);
      expect(hrefs.some((h) => h.includes("github.com"))).toBe(true);
    }
    expect(cvHref("de")).not.toBe(cvHref("en"));
  });

  it("leaves out private data", () => {
    const text =
      JSON.stringify(getContent("de")) + JSON.stringify(getContent("en"));
    expect(text).not.toMatch(/Telefon|phone|Geburts|birth|Note\b|grade|GPA/i);
  });
});

describe("project entries", () => {
  const projects = (l: (typeof locales)[number]) =>
    getEntries(l).filter((e) => e.group === "projects");

  it("lists all five projects with a short status hint", () => {
    expect(projects("de").map((e) => [e.slug, e.hint])).toEqual([
      ["surfcamp-booking", "live"],
      ["ai-translator", "Uni"],
      ["theming-feature", "Arbeitsprobe"],
      ["llm-booking", "in Arbeit"],
      ["monitoring-dashboard", "Uni"],
    ]);
  });

  it("exposes only https links, and none on the work sample", () => {
    for (const locale of locales) {
      for (const e of projects(locale)) {
        for (const l of e.links) expect(l.href).toMatch(/^https:\/\//);
      }
      expect(findEntry(locale, "theming-feature")?.links).toEqual([]);
    }
    expect(findEntry("de", "surfcamp-booking")?.links).toEqual([
      { label: "Live ansehen", href: "https://laybackresurf.com" },
    ]);
  });

  it("rejects a work sample that links to code", () => {
    const bad = structuredClone(getContent("de"));
    const sample = bad.projects.find((p) => p.workSample)!;
    sample.links = [{ kind: "github", url: "https://github.com/x/y" }];
    expect(contentSchema.safeParse(bad).success).toBe(false);
  });
});
