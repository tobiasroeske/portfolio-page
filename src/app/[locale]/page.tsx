import { EntryView } from "@/components/EntryView";
import { getContent } from "@/content";
import { findEntry } from "@/content/entries";
import { resolveLocale } from "@/i18n/resolve-locale";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const entry = findEntry(locale, "about")!;
  return (
    <EntryView
      entry={entry}
      allContentLabel={getContent(locale).ui.allContent}
    />
  );
}
