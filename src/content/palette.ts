import type { Locale } from "@/i18n/routing";
import { cvHref } from "./cv";
import { hasCaseStudy } from "./case-study-slugs";
import { entryHref, findEntry, groupEntries, type Entry } from "./entries";
import { getContent } from "./index";
import type { PaletteGroup, PaletteItem } from "./palette-filter";
import { getSkillCategories } from "./skills";

/** The launcher list with its actions, derived from the content of one locale. */
export function getPalette(locale: Locale): PaletteGroup[] {
  const { ui } = getContent(locale);
  const skills = getSkillCategories(locale).flatMap((c) => c.skills);

  const entryItems = (e: Entry, group: string): PaletteItem[] => {
    const usedSkills = skills
      .filter((s) => s.usedIn.some((use) => use.slug === e.slug))
      .map((s) => s.name);
    const searchText = [
      e.label,
      e.hint,
      e.subtitle,
      group,
      ...usedSkills,
      ...e.tags,
    ].join(" ");
    const item: PaletteItem = {
      kind: "entry",
      id: e.slug,
      slug: e.slug,
      href: entryHref(locale, e),
      label: e.label,
      hint: e.hint,
      caseStudyHref: e.caseStudyHref,
      searchText,
    };
    if (!e.caseStudyHref) return [item];
    return [
      item,
      {
        kind: "entry",
        id: `${e.slug}-case-study`,
        slug: e.slug,
        href: e.caseStudyHref,
        label: e.label,
        hint: ui.caseStudy.label,
        searchOnly: true,
        searchText: `${searchText} ${ui.caseStudy.label}`,
      },
    ];
  };

  return [
    ...groupEntries(locale).map((g) => ({
      id: g.id,
      label: g.label,
      items: g.entries.flatMap((e) => entryItems(e, g.label)),
    })),
    {
      id: "actions",
      label: ui.palette.actions,
      items: getActions(locale),
    },
  ];
}

/**
 * The overlay: the sections of the home page, the projects on the stage, their
 * case studies and the actions.
 */
export function getCommandPalette(locale: Locale): PaletteGroup[] {
  const { ui, home } = getContent(locale);
  const { palette } = ui;
  const entry = (
    id: string,
    href: string,
    label: string,
    ...keywords: string[]
  ): PaletteItem => ({
    kind: "entry",
    id,
    slug: id,
    href,
    label,
    hint: "",
    searchText: [label, ...keywords].join(" "),
  });
  const section = (anchor: string, label: string, ...keywords: string[]) =>
    entry(
      `section-${anchor}`,
      `/${locale}#${anchor}`,
      label,
      home.nav.label,
      ...keywords,
    );
  const projects = home.stage.projects.map((p) => {
    const tech = findEntry(locale, p.slug)!.tags;
    return { ...p, keywords: [p.title, ...tech] };
  });

  return [
    {
      id: "sections",
      label: home.nav.label,
      items: [
        section("projekte", home.nav.projects),
        section("arbeit", palette.workSection, home.work.stack),
        section("weg", home.nav.about, palette.journeyKeywords),
        section("kontakt", home.nav.contact),
      ],
    },
    {
      id: "projects",
      label: home.nav.projects,
      items: projects.map((p) =>
        entry(p.slug, `/${locale}#${p.slug}`, p.name, ...p.keywords),
      ),
    },
    {
      id: "case-studies",
      label: ui.caseStudy.label,
      items: projects
        .filter((p) => hasCaseStudy(p.slug))
        .map((p) =>
          entry(
            `${p.slug}-case-study`,
            `/${locale}/${p.slug}/case-study`,
            p.name,
            ...p.keywords,
            ui.caseStudy.label,
          ),
        ),
    },
    { id: "actions", label: palette.actions, items: getActions(locale) },
  ];
}

function getActions(locale: Locale): PaletteItem[] {
  const { ui, contact } = getContent(locale);
  const { palette } = ui;
  const action = (id: string, label: string, hint = "", keywords = "") => ({
    id: `action-${id}`,
    label,
    hint,
    searchText: [label, hint, keywords, palette.actions].join(" "),
  });
  return [
    {
      ...action("locale", palette.switchLocale, "", palette.localeKeywords),
      kind: "locale",
    },
    {
      ...action("theme", ui.theme, "", palette.themeKeywords),
      kind: "theme",
    },
    {
      ...action(
        "copy-email",
        palette.copyEmail,
        "",
        `${contact.email} ${palette.emailKeywords}`,
      ),
      kind: "copy",
      text: contact.email,
    },
    {
      ...action("cv", palette.downloadCv, palette.cvFormat, palette.cvKeywords),
      kind: "download",
      href: cvHref(locale),
    },
    ...contact.links.map((l): PaletteItem => ({
      ...action(l.label.toLowerCase(), l.label, palette.newTab),
      kind: "external",
      href: l.href,
    })),
  ];
}
