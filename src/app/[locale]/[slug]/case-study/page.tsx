import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { TrackCaseStudy } from "@/components/TrackCaseStudy";
import { getContent } from "@/content";
import { getCaseStudy } from "@/content/case-studies";
import { caseStudySlugs } from "@/content/case-study-slugs";
import { entryHref, findEntry } from "@/content/entries";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    caseStudySlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[slug]/case-study">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const entry = findEntry(locale, slug);
  if (!entry) return {};
  const { ui, name } = getContent(locale);
  return {
    title: `${entry.title} (${ui.caseStudy.label}) – ${name}`,
    description: entry.subtitle,
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/[locale]/[slug]/case-study">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const entry = findEntry(locale, slug);
  const study = getCaseStudy(locale, slug);
  if (!entry || !study) notFound();
  return (
    <>
      <TrackCaseStudy slug={slug} />
      <CaseStudyView
        entry={entry}
        cardHref={entryHref(locale, entry)}
        study={study}
        ui={getContent(locale).ui}
      />
    </>
  );
}
