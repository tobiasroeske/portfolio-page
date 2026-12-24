import type { Locale } from "@/i18n/routing";
import { hasCaseStudy } from "./case-study-slugs";
import { cvHref } from "./cv";
import { getContent, getStationPeriod } from "./index";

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
  links: { label: string; href: string; download?: boolean }[];
  photo?: { src: string; alt: string };
  /** Address of the case study, for projects that have one. */
  caseStudyHref?: string;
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
  const skillNames = new Map(
    c.skills.categories.flatMap((k) => k.items.map((s) => [s.id, s.name])),
  );
  return [
    {
      ...base,
      slug: ROOT_SLUG,
      group: "start",
      label: c.about.title,
      eyebrow: c.role,
      title: c.about.title,
      subtitle: c.about.subtitle,
      paragraphs: [c.about.interests, ...c.about.body],
      facts: c.about.facts,
      photo: { src: "/images/profil.webp", alt: c.about.photoAlt },
    },
    {
      ...base,
      slug: "education",
      group: "start",
      label: c.education.title,
      eyebrow: g.start,
      title: c.education.title,
      subtitle: c.education.subtitle,
      facts: c.education.items.map((i) => ({
        label: i.period,
        value: `${i.title}, ${i.org}`,
      })),
    },
    ...c.timeline.map((s): Entry => ({
      ...base,
      slug: s.slug,
      group: "timeline",
      label: s.role,
      hint: s.start.slice(0, 4),
      eyebrow: `${g.timeline} · ${getStationPeriod(locale, s)}`,
      title: s.role,
      subtitle: `${s.org} · ${s.location}`,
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
      tags: [...p.skills.map((id) => skillNames.get(id)!), ...p.otherTech],
      links: p.links.map((l) => ({ label: c.ui.links[l.kind], href: l.url })),
      caseStudyHref: hasCaseStudy(p.slug)
        ? `${entryHref(locale, p)}/case-study`
        : undefined,
    })),
    {
      ...base,
      slug: "skills",
      group: "skills",
      label: c.skills.title,
      eyebrow: g.skills,
      title: c.skills.title,
      subtitle: c.skills.subtitle,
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
      links: [
        { label: c.ui.cv, href: cvHref(locale), download: true },
        { label: "E-Mail", href: `mailto:${c.contact.email}` },
        ...c.contact.links,
      ],
    },
  ];
}

export function findEntry(locale: Locale, slug: string): Entry | undefined {
  return getEntries(locale).find((e) => e.slug === slug);
}

/** Address without the locale: About is the root entry (""), all others `/<slug>`. */
export function entryPath(entry: Pick<Entry, "slug">): string {
  return entry.slug === ROOT_SLUG ? "" : `/${entry.slug}`;
}

export function entryHref(locale: Locale, entry: Pick<Entry, "slug">): string {
  return `/${locale}${entryPath(entry)}`;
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
