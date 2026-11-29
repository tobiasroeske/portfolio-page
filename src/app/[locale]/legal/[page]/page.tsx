import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";

export const dynamicParams = false;

const pages = ["imprint", "privacy"] as const;

export function generateStaticParams() {
  return locales.flatMap((locale) => pages.map((page) => ({ locale, page })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/[page]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { page } = await params;
  const { ui, name } = getContent(locale);
  const title = page === "imprint" ? ui.imprint : ui.privacy;
  return { title: `${title} – ${name}`, robots: { index: false } };
}

/** Placeholder until the legal texts (Impressum, Datenschutz) are written. */
export default async function LegalPage({
  params,
}: PageProps<"/[locale]/legal/[page]">) {
  const locale = await resolveLocale(params);
  const { page } = await params;
  if (page !== "imprint" && page !== "privacy") notFound();
  const { ui } = getContent(locale);
  return (
    <article className="view max-w-[64ch]">
      <h1 className="mb-2 text-4xl font-bold tracking-tight">
        {page === "imprint" ? ui.imprint : ui.privacy}
      </h1>
      <p className="text-mute">{ui.legalPending}</p>
    </article>
  );
}
