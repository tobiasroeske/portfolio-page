"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { KeyboardEvent } from "react";
import { useSkillSelection } from "./SkillSelection";

export type ListGroup = {
  id: string;
  label: string;
  entries: {
    slug: string;
    href: string;
    label: string;
    hint: string;
    caseStudyHref?: string;
  }[];
};

export function EntryList({ groups }: { groups: ListGroup[] }) {
  const pathname = usePathname();
  const { selected } = useSkillSelection();

  function onKeyDown(e: KeyboardEvent<HTMLUListElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = Array.from(
      e.currentTarget.querySelectorAll<HTMLAnchorElement>("a"),
    );
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (at === -1) return;
    e.preventDefault();
    const step = e.key === "ArrowDown" ? 1 : -1;
    links[Math.min(Math.max(at + step, 0), links.length - 1)]?.focus();
  }

  return (
    <ul className="flex-1 overflow-auto p-1.5" onKeyDown={onKeyDown}>
      {groups.map((group) => (
        <li key={group.id}>
          <h2 className="text-mute px-2.5 pt-3 pb-1 font-mono text-[11px] font-medium tracking-[0.08em] uppercase">
            {group.label}
          </h2>
          <ul>
            {group.entries.map((entry) => {
              // On the case study its project stays marked, but is not the page itself.
              const current =
                pathname === entry.href
                  ? "page"
                  : pathname === entry.caseStudyHref
                    ? "true"
                    : undefined;
              const highlighted = selected?.usedIn.some(
                (use) => use.slug === entry.slug,
              );
              return (
                <li key={entry.slug}>
                  <Link
                    href={entry.href}
                    aria-current={current}
                    data-highlighted={highlighted || undefined}
                    className={`data-highlighted:bg-hi data-highlighted:ring-accent hover:bg-hi aria-[current]:bg-hi aria-[current]:before:bg-accent relative flex items-baseline justify-between gap-2.5 rounded-lg px-2.5 py-1.5 text-sm aria-[current]:before:absolute aria-[current]:before:inset-y-1.5 aria-[current]:before:left-0 aria-[current]:before:w-0.5 aria-[current]:before:rounded data-highlighted:ring-1 data-highlighted:ring-inset motion-safe:transition motion-safe:duration-150`}
                  >
                    <span>{entry.label}</span>
                    <small className="text-mute font-mono text-[11px] whitespace-nowrap">
                      {entry.hint}
                    </small>
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}
