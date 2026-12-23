import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";
import type { Entry } from "@/content/entries";
import type { Content } from "@/content/schema";
import { EntryHeader } from "./EntryHeader";
import { LinkList } from "./LinkList";
import { TagList } from "./TagList";

export function CaseStudyView({
  entry,
  cardHref,
  study: { Body },
  ui,
}: {
  entry: Entry;
  cardHref: string;
  study: CaseStudy;
  ui: Content["ui"];
}) {
  const components: MDXComponents = {
    h2: ({ children }) => (
      <h2 className="text-accent mt-7 mb-2 font-mono text-xs font-medium tracking-[0.08em] uppercase">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-3.5 mb-0.5 font-semibold">{children}</h3>
    ),
    p: ({ children }) => <p className="mb-3">{children}</p>,
    ul: ({ children }) => (
      <ul className="mb-3 list-disc pl-[1.1em]">{children}</ul>
    ),
    Stack: () => <TagList tags={entry.tags} />,
    Links: () =>
      entry.links.length > 0 ? <LinkList links={entry.links} /> : null,
  };
  return (
    <article className="view max-w-[64ch]">
      <EntryHeader
        allContentLabel={ui.allContent}
        eyebrow={`${ui.caseStudy.label} · ${entry.hint}`}
        title={entry.title}
        subtitle={entry.subtitle}
        transitionName={entry.caseStudyHref}
      >
        <p className="mb-4 text-sm">
          <Link href={cardHref} className="text-mute hover:text-fg">
            <span aria-hidden="true">←</span> {ui.caseStudy.back}
          </Link>
        </p>
      </EntryHeader>
      <Body components={components} />
    </article>
  );
}
