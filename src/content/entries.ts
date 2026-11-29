import type { Locale } from "@/i18n/routing";
import { getContent } from "./index";

export const groupIds = [
  "start",
  "timeline",
  "projects",
  "skills",
  "contact",
] as const;
export type GroupId = (typeof groupIds)[number];

/** One launcher entry: a row in the list and a statically rendered route. */
export type Entry = {
  slug: string;
  group: GroupId;
  label: string;
  hint: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  bullets: string[];
  tags: string[];
  facts: { label: string; value: string }[];
  links: { label: string; href: string }[];
};

const ROOT_SLUG = "about";

const base = {
  hint: "",
  paragraphs: [],
  bullets: [],
  tags: [],
  facts: [],
  links: [],
} satisfies Partial<Entry>;

/** Derives every launcher entry from the content, in display order. */
export function getEntries(locale: Locale): Entry[] {
  const c = getContent(locale);
  const g = c.ui.groups;
  return [
    {
      ...base,
      slug: ROOT_SLUG,
      group: "start",
      label: c.about.title,
      eyebrow: c.about.title,
      title: c.about.title,
      subtitle: c.about.subtitle,
      paragraphs: c.about.body,
      facts: c.about.facts,
    },
    ...c.timeline.map((s): Entry => ({
      ...base,
      slug: s.slug,
      group: "timeline",
      label: s.role,
      hint: s.start.slice(0, 4),
      eyebrow: `${g.timeline} · ${s.period}`,
      title: s.role,
      subtitle: s.org,
      bullets: s.bullets,
    })),
    ...c.projects.map((p): Entry => ({
      ...base,
      slug: p.slug,
      group: "projects",
      label: p.title,
      hint: p.status,
      eyebrow: `${g.projects} · ${p.status}`,
      title: p.title,
      subtitle: p.subtitle,
      paragraphs: p.body,
      tags: p.tags,
      links: p.links.map((l) => ({ label: c.ui.links[l.kind], href: l.url })),
    })),
    {
      ...base,
      slug: "skills",
      group: "skills",
      label: c.skills.title,
      eyebrow: g.skills,
      title: c.skills.title,
      subtitle: c.skills.subtitle,
      facts: c.skills.categories.map((k) => ({
        label: k.name,
        value: k.items.join(", "),
      })),
    },
    {
      ...base,
      slug: "contact",
      group: "contact",
      label: c.contact.title,
      eyebrow: g.contact,
      title: c.contact.title,
      subtitle: c.contact.subtitle,
      paragraphs: [c.contact.email],
    },
  ];
}

export function findEntry(locale: Locale, slug: string): Entry | undefined {
  return getEntries(locale).find((e) => e.slug === slug);
}

/** About is the root entry and lives at `/<locale>`; all others at `/<locale>/<slug>`. */
export function entryHref(locale: Locale, entry: Pick<Entry, "slug">): string {
  return entry.slug === ROOT_SLUG ? `/${locale}` : `/${locale}/${entry.slug}`;
}

export function groupEntries(locale: Locale) {
  const labels = getContent(locale).ui.groups;
  const entries = getEntries(locale);
  return groupIds.map((id) => ({
    id,
    label: labels[id],
    entries: entries.filter((e) => e.group === id),
  }));
}
