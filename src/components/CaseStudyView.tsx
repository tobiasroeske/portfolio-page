import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { CaseStudy, CaseStudyHead } from "@/content/case-studies";
import type { Content } from "@/content/schema";
import { textLinkClass } from "./text-link";

export function CaseStudyView({
  head,
  study: { Body },
  labels,
}: {
  head: CaseStudyHead;
  study: CaseStudy;
  labels: Content["ui"]["caseStudy"];
}) {
  const components: MDXComponents = {
    h2: ({ children }) => (
      <h2 className="mt-10 mb-3 text-[26px] leading-[1.15] font-bold first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-1 text-lg font-semibold text-balance">
        {children}
      </h3>
    ),
    p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
    ul: ({ children }) => (
      <ul className="mb-4 list-disc pl-[1.1em]">{children}</ul>
    ),
    Stack: () => (
      <ul className="flex flex-wrap gap-2 text-[15px]">
        {head.tech.map((name) => (
          <li key={name} className="bg-field rounded-lg px-3 py-1">
            {name}
          </li>
        ))}
      </ul>
    ),
    Links: () => (
      <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
        {head.links.map((link) => (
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
      </ul>
    ),
  };
  return (
    <article className="px-gutter pb-[clamp(56px,8vw,112px)]">
      <header className="flex flex-col items-start gap-3 pt-[clamp(16px,3vw,40px)] pb-8">
        <Link href={head.backHref} className={textLinkClass}>
          {labels.back}
        </Link>
        <p className="text-mute-on-bg mt-4 font-semibold">{labels.label}</p>
        <h1 className="text-[clamp(40px,5.6vw,80px)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">
          {head.title}
        </h1>
        <p className="text-[clamp(20px,2.2vw,26px)] leading-[1.3] text-balance">
          {head.subtitle}
        </p>
      </header>
      <div className="bg-panel rounded-[20px] p-[clamp(20px,4vw,56px)]">
        <div className="max-w-[68ch]">
          <Body components={components} />
        </div>
      </div>
    </article>
  );
}
