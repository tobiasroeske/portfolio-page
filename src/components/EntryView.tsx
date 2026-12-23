import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Entry } from "@/content/entries";
import type { Content } from "@/content/schema";
import { EntryHeader } from "./EntryHeader";
import { LinkList, linkClass } from "./LinkList";
import { TagList } from "./TagList";

export function EntryView({
  entry,
  ui,
  children,
}: {
  entry: Entry;
  ui: Content["ui"];
  children?: ReactNode;
}) {
  return (
    <article className="view max-w-[64ch]">
      <EntryHeader
        allContentLabel={ui.allContent}
        eyebrow={entry.eyebrow}
        title={entry.title}
        subtitle={entry.subtitle}
        transitionName={entry.caseStudyHref}
      >
        {entry.photo && (
          <Image
            src={entry.photo.src}
            alt={entry.photo.alt}
            width={96}
            height={96}
            priority
            className="mb-4 size-24 rounded-full object-cover"
          />
        )}
      </EntryHeader>
      {entry.paragraphs.map((p) => (
        <p key={p} className="mb-3.5">
          {p}
        </p>
      ))}
      {entry.bullets.length > 0 && (
        <ul className="text-mute mb-4 list-disc pl-[1.1em]">
          {entry.bullets.map((b) => (
            <li key={b} className="my-1">
              {b}
            </li>
          ))}
        </ul>
      )}
      {entry.tags.length > 0 && <TagList tags={entry.tags} />}
      {(entry.links.length > 0 || entry.caseStudyHref) && (
        <LinkList links={entry.links}>
          {entry.caseStudyHref && (
            <li>
              <Link href={entry.caseStudyHref} className={linkClass}>
                {ui.caseStudy.open} <span aria-hidden="true">→</span>
              </Link>
            </li>
          )}
        </LinkList>
      )}
      {entry.facts.length > 0 && (
        <dl className="mt-5 grid gap-2.5">
          {entry.facts.map((f) => (
            <div key={f.label} className="flex items-baseline gap-3">
              <dt className="text-accent min-w-[7.5em] font-mono text-xs font-medium">
                {f.label}
              </dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {children}
    </article>
  );
}
