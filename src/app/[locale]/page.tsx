import type { Metadata } from "next";
import { EntryView } from "@/components/EntryView";
import { getContent } from "@/content";
import { findEntry } from "@/content/entries";
import { resolveLocale } from "@/i18n/resolve-locale";
import { getPageMetadata } from "@/seo/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  return getPageMetadata(await resolveLocale(params), "");
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const entry = findEntry(locale, "about")!;
  return <EntryView entry={entry} ui={getContent(locale).ui} />;
}
