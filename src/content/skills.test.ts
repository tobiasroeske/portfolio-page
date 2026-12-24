import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/routing";
import { findEntry } from "./entries";
import { getContent } from "./index";
import { contentSchema } from "./schema";
import { getSkillCategories } from "./skills";

const usesOf = (locale: (typeof locales)[number], id: string) =>
  getSkillCategories(locale)
    .flatMap((g) => g.skills)
    .find((s) => s.id === id)
    ?.usedIn.map((u) => u.slug);

describe("skill references", () => {
  it("rejects a station or project that references an unknown skill", () => {
    for (const key of ["timeline", "projects"] as const) {
      const bad = structuredClone(getContent("de"));
      bad[key][0]!.skills.push("cobol");
      const result = contentSchema.safeParse(bad);
      expect(result.success).toBe(false);
      expect(result.error?.issues[0]?.path.slice(0, 3)).toEqual([
        key,
        0,
        "skills",
      ]);
    }
  });

  it("rejects duplicate skill ids", () => {
    const bad = structuredClone(getContent("de"));
    const [first, second] = bad.skills.categories;
    second!.items.push(first!.items[0]!);
    expect(contentSchema.safeParse(bad).success).toBe(false);
  });

  it("uses the same skills and references in every locale", () => {
    const structure = (locale: (typeof locales)[number]) => {
      const c = getContent(locale);
      return {
        skills: c.skills.categories.map((k) => k.items.map((s) => s.id)),
        refs: [...c.timeline, ...c.projects].map((e) => [e.slug, e.skills]),
      };
    };
    expect(structure("en")).toEqual(structure("de"));
  });
});

describe("getSkillCategories", () => {
  it("groups skills by category", () => {
    expect(getSkillCategories("de").map((g) => g.name)).toEqual([
      "Frontend",
      "Testing",
      "Backend & Infra",
      "eLearning",
      "Tools",
    ]);
  });

  it("derives the stations and projects of a skill, in launcher order", () => {
    for (const locale of locales) {
      expect(usesOf(locale, "playwright")).toEqual(["professional-developer"]);
      expect(usesOf(locale, "supabase")).toEqual([
        "layback-surfcamp",
        "surfcamp-booking",
        "ai-translator",
      ]);
    }
  });

  it("links each use to its entry with a localized label", () => {
    const supabase = getSkillCategories("en")
      .flatMap((g) => g.skills)
      .find((s) => s.id === "supabase")!;
    expect(supabase.usedIn[0]).toEqual({
      slug: "layback-surfcamp",
      href: "/en/layback-surfcamp",
      label: "Founder & Managing Director",
      detail: "Layback Surfcamp S.L.",
    });
    expect(supabase.usedIn[1]).toEqual({
      slug: "surfcamp-booking",
      href: "/en/surfcamp-booking",
      label: "Online surf school booking system",
      detail: "live",
    });
  });

  it("offers no skill without a station or project", () => {
    const unused = getSkillCategories("de")
      .flatMap((g) => g.skills)
      .filter((s) => s.usedIn.length === 0);
    expect(unused).toEqual([]);
  });
});

describe("project tags", () => {
  it("show referenced skills by name, followed by other technologies", () => {
    expect(findEntry("de", "llm-booking")?.tags).toEqual([
      "React",
      "TypeScript",
      "PostgreSQL",
      "FastAPI",
      "LLM",
    ]);
  });

  it("do not repeat a skill as free text", () => {
    for (const locale of locales) {
      const { skills, projects } = getContent(locale);
      const names = skills.categories.flatMap((k) =>
        k.items.map((s) => s.name),
      );
      for (const p of projects) {
        expect(p.otherTech.filter((t) => names.includes(t))).toEqual([]);
      }
    }
  });
});
