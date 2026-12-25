import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TrackCaseStudy } from "@/components/TrackCaseStudy";
import { getContent } from "@/content";
import { getCaseStudy, getCaseStudyHead } from "@/content/case-studies";
import { caseStudySlugs, hasCaseStudy } from "@/content/case-study-slugs";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";
import { getPageMetadata } from "@/seo/pages";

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
  return getPageMetadata(locale, `/${slug}/case-study`);
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/[locale]/[slug]/case-study">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  if (!hasCaseStudy(slug)) notFound();
  return (
    <>
      <TrackCaseStudy slug={slug} />
      <SiteHeader locale={locale} />
      <main
        // The palette moves the focus here.
        tabIndex={-1}
        className="text-[17px] leading-[1.6] outline-none!"
      >
        <CaseStudyView
          head={getCaseStudyHead(locale, slug)}
          study={getCaseStudy(locale, slug)!}
          labels={getContent(locale).ui.caseStudy}
        />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
