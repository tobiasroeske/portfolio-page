import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { textLinkClass } from "@/components/text-link";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";
import { getPageMetadata, legalPages } from "@/seo/pages";

export const dynamicParams = false;

const isPage = (value: string): value is (typeof legalPages)[number] =>
  (legalPages as readonly string[]).includes(value);

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    legalPages.map((page) => ({ locale, page })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/[page]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { page } = await params;
  return getPageMetadata(locale, `/legal/${page}`);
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
    <>
      <SiteHeader locale={locale} />
      <main
        // The palette moves the focus here.
        tabIndex={-1}
        className="px-gutter pb-[clamp(56px,8vw,112px)] text-[17px] leading-[1.6] outline-none!"
      >
        <header className="flex flex-col gap-3 pt-[clamp(16px,3vw,40px)] pb-8">
          <h1 className="text-[clamp(32px,5vw,60px)] leading-[1.05] font-semibold tracking-[-0.02em] hyphens-auto">
            {ui[page]}
          </h1>
          <p className="max-w-[62ch]">{intro}</p>
        </header>
        <div className="bg-panel rounded-[20px] p-[clamp(20px,4vw,56px)]">
          <div className="max-w-[68ch]">
            {sections.map((section) => (
              <section key={section.title} className="mb-6">
                <h2 className="mb-2 text-xl font-bold">{section.title}</h2>
                {section.body.map((p) => (
                  <p key={p} className="mb-3 last:mb-0">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            {/* Both texts end by pointing to the email address. */}
            <a href={`mailto:${contact.email}`} className={textLinkClass}>
              {contact.email}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
