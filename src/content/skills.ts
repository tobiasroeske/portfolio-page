import type { Locale } from "@/i18n/routing";
import { entryHref } from "./entries";
import { getContent } from "./index";

/** A station or project in which a skill was used. */
export type SkillUse = {
  slug: string;
  href: string;
  label: string;
  detail: string;
};

export type Skill = { id: string; name: string; usedIn: SkillUse[] };

export type SkillCategory = { name: string; skills: Skill[] };

/**
 * Skills by category, each with the stations and projects that reference it.
 * The references live on stations and projects only; this is the reverse view.
 */
export function getSkillCategories(locale: Locale): SkillCategory[] {
  const c = getContent(locale);
  const candidates = [
    ...c.timeline.map((s) => ({ ...s, label: s.role, detail: s.org })),
    ...c.projects.map((p) => ({ ...p, label: p.title, detail: p.status })),
  ];
  return c.skills.categories.map((category) => ({
    name: category.name,
    skills: category.items.map(({ id, name }) => ({
      id,
      name,
      usedIn: candidates
        .filter((e) => e.skills.includes(id))
        .map(({ slug, label, detail }) => ({
          slug,
          href: entryHref(locale, { slug }),
          label,
          detail,
        })),
    })),
  }));
}
