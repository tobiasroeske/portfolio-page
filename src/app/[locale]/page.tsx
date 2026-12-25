import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BookingDemo } from "@/components/BookingDemo";
import { InquiryDemo } from "@/components/InquiryDemo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stage } from "@/components/Stage";
import { textLinkClass } from "@/components/text-link";
import { TranslatorDemo } from "@/components/TranslatorDemo";
import { getContent } from "@/content";
import { hasCaseStudy } from "@/content/case-study-slugs";
import { cvHref } from "@/content/cv";
import { resolveLocale } from "@/i18n/resolve-locale";
import { getPageMetadata } from "@/seo/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  return getPageMetadata(await resolveLocale(params), "");
}

const photo = "/images/profil.webp";
const sectionClass = "outline-none! px-gutter py-[clamp(56px,7vw,104px)]";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const { home, contact, ui } = getContent(locale);
  const { hero, stage, work, journey } = home;

  return (
    <>
      <SiteHeader locale={locale} onHomePage />
      <main className="text-[17px] leading-[1.6]">
        <section className="px-gutter flex flex-wrap items-end gap-x-16 gap-y-8 pt-[clamp(32px,5vw,72px)] pb-10">
          <h1 className="min-w-0 flex-[2_1_520px] text-[clamp(40px,5.6vw,80px)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">
            <KeepHyphenated text={hero.title} />
          </h1>
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
            <Image
              src={photo}
              alt={hero.photoAlt}
              width={88}
              height={88}
              loading="eager"
              className="size-22 rounded-full object-cover object-[50%_18%]"
            />
            <Paragraph>{hero.body}</Paragraph>
          </div>
        </section>

        <section
          id="projekte"
          tabIndex={-1}
          aria-label={home.nav.projects}
          className="px-gutter pb-[clamp(56px,8vw,112px)] outline-none!"
        >
          <Stage
            label={home.nav.projects}
            projects={stage.projects}
            links={Object.fromEntries(
              stage.projects
                .filter(({ slug }) => hasCaseStudy(slug))
                .map(({ slug }) => [
                  slug,
                  <Link
                    key={slug}
                    href={`/${locale}/${slug}/case-study`}
                    className={`self-start ${textLinkClass}`}
                  >
                    {ui.caseStudy.open}
                  </Link>,
                ]),
            )}
            demos={{
              "surfcamp-booking": <BookingDemo texts={stage.booking} />,
              "llm-booking": <InquiryDemo texts={stage.inquiry} />,
              "ai-translator": <TranslatorDemo texts={stage.translator} />,
            }}
          />
        </section>

        <section
          id="arbeit"
          // The palette moves the focus here.
          tabIndex={-1}
          className={`bg-work ${sectionClass}`}
        >
          <div className="flex flex-wrap gap-x-20 gap-y-8">
            <SectionTitle className="min-w-0 flex-[1_1_380px]">
              {work.title}
            </SectionTitle>
            <div className="flex min-w-0 flex-[1.2_1_420px] flex-col gap-[18px] text-lg leading-[1.6]">
              {work.body.map((text) => (
                <Paragraph key={text}>{text}</Paragraph>
              ))}
              <p className="mt-2 font-semibold text-balance">{work.stack}</p>
            </div>
          </div>
        </section>

        <section
          id="weg"
          // The palette moves the focus here.
          tabIndex={-1}
          className={`bg-journey ${sectionClass}`}
        >
          <div className="flex flex-wrap items-center gap-x-20 gap-y-8">
            <div className="min-w-0 flex-[1_1_300px]">
              {/* The same portrait as in the hero, so it needs no second description. */}
              <Image
                src={photo}
                alt=""
                width={440}
                height={550}
                className="aspect-4/5 w-full max-w-[440px] rounded-[20px] object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-[1.6_1_440px] flex-col gap-5 text-lg leading-[1.6]">
              <SectionTitle>{journey.title}</SectionTitle>
              {journey.body.map((text) => (
                <Paragraph key={text}>{text}</Paragraph>
              ))}
            </div>
          </div>
        </section>

        <section
          id="kontakt"
          // The palette moves the focus here.
          tabIndex={-1}
          className={`bg-contact flex flex-col gap-5 text-lg leading-[1.6] ${sectionClass}`}
        >
          <SectionTitle>{home.contact.title}</SectionTitle>
          <Paragraph>{home.contact.body}</Paragraph>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            <li>
              <a href={`mailto:${contact.email}`} className={textLinkClass}>
                {contact.email}
              </a>
            </li>
            {contact.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={cvHref(locale)} download className={textLinkClass}>
                {ui.cv}
              </a>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-[clamp(32px,4vw,52px)] leading-[1.05] font-semibold tracking-[-0.02em] text-balance ${className}`}
    >
      {children}
    </h2>
  );
}

/** Large type: "Web-Apps" must not break after its hyphen. */
function KeepHyphenated({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Paragraph({ children }: { children: ReactNode }) {
  return <p className="max-w-[62ch]">{children}</p>;
}
