import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryHeader } from "@/components/EntryHeader";
import { LinkList } from "@/components/LinkList";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";

export const dynamicParams = false;

const pages = ["imprint", "privacy"] as const;

const isPage = (value: string): value is (typeof pages)[number] =>
  (pages as readonly string[]).includes(value);

export function generateStaticParams() {
  return locales.flatMap((locale) => pages.map((page) => ({ locale, page })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/[page]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { page } = await params;
  const { ui, name } = getContent(locale);
  if (!isPage(page)) return {};
  return { title: `${ui[page]} – ${name}`, robots: { index: false } };
}

export default async function LegalPage({
  params,
}: PageProps<"/[locale]/legal/[page]">) {
  const locale = await resolveLocale(params);
  const { page } = await params;
  if (!isPage(page)) notFound();
  const { ui, legal, contact } = getContent(locale);
  const { intro, sections } = legal[page];
  return (
    <article className="view max-w-[64ch]">
      <EntryHeader
        allContentLabel={ui.allContent}
        eyebrow={ui.legalNav}
        title={ui[page]}
        subtitle={intro}
      />
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="mt-6 mb-1 font-semibold">{section.title}</h2>
          {section.body.map((p) => (
            <p key={p} className="mb-3">
              {p}
            </p>
          ))}
        </section>
      ))}
      {/* Both texts end by pointing to the email address. */}
      <LinkList
        links={[{ label: contact.email, href: `mailto:${contact.email}` }]}
      />
    </article>
  );
}
