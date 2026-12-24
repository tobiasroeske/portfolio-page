/** One row of the launcher list: an entry to open or an action to run. */
export type PaletteItem = {
  id: string;
  label: string;
  hint: string;
  /** Everything the search looks at, including words that are not displayed. */
  searchText: string;
} & (
  | {
      kind: "entry";
      href: string;
      /** Slug of the station or project, for the skill highlight. */
      slug: string;
      caseStudyHref?: string;
      /** Only listed as a search result, e.g. a case study next to its project. */
      searchOnly?: boolean;
    }
  | { kind: "download" | "external"; href: string }
  | { kind: "copy"; text: string }
  | { kind: "locale" | "theme" }
);

export type PaletteGroup = { id: string; label: string; items: PaletteItem[] };

/** Lower case without accents, so "uber" finds "Über". */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Items that contain every word of the query, in list order; empty groups drop out. */
export function filterPalette(
  groups: PaletteGroup[],
  query: string,
): PaletteGroup[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = (item: PaletteItem) => {
    if (words.length === 0) return !("searchOnly" in item && item.searchOnly);
    const text = normalize(item.searchText);
    return words.every((word) => text.includes(word));
  };
  return groups
    .map((group) => ({ ...group, items: group.items.filter(matches) }))
    .filter((group) => group.items.length > 0);
}
