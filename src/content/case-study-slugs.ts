/** Projects with a case study; the texts are `case-studies/<slug>.<locale>.mdx`. */
export const caseStudySlugs = [
  "surfcamp-booking",
  "ai-translator",
  "theming-feature",
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];

export function hasCaseStudy(slug: string): slug is CaseStudySlug {
  return (caseStudySlugs as readonly string[]).includes(slug);
}
