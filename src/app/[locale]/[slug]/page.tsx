import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryView } from "@/components/EntryView";
import { SkillExplorer } from "@/components/SkillExplorer";
import { getContent } from "@/content";
import { findEntry, getEntries } from "@/content/entries";
import { getSkillCategories } from "@/content/skills";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getEntries(locale)
      .filter((e) => e.slug !== "about")
      .map((e) => ({ locale, slug: e.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const entry = findEntry(locale, slug);
  if (!entry) return {};
  return { title: `${entry.title} – ${getContent(locale).name}` };
}

export default async function EntryPage({
  params,
}: PageProps<"/[locale]/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const entry = findEntry(locale, slug);
  if (!entry || slug === "about") notFound();
  const { ui, skills } = getContent(locale);
  return (
    <EntryView entry={entry} allContentLabel={ui.allContent}>
      {entry.group === "skills" && (
        <SkillExplorer
          categories={getSkillCategories(locale)}
          hint={skills.hint}
          usedInLabel={skills.usedIn}
        />
      )}
    </EntryView>
  );
}
