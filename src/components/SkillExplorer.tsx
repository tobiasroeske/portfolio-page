"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { SkillCategory } from "@/content/skills";
import { useSkillSelection } from "./SkillSelection";

export function SkillExplorer({
  categories,
  hint,
  usedInLabel,
}: {
  categories: SkillCategory[];
  hint: string;
  usedInLabel: string;
}) {
  const { selected, select } = useSkillSelection();

  // The highlight belongs to this view: leaving it clears the launcher list.
  useEffect(() => () => select(null), [select]);

  return (
    <>
      {categories.map((category) => (
        <section key={category.name} className="mb-4">
          <h2 className="text-accent mb-1.5 font-mono text-xs font-medium">
            {category.name}
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {category.skills.map((skill) => {
              const pressed = selected?.id === skill.id;
              return (
                <li key={skill.id}>
                  <button
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => select(pressed ? null : skill)}
                    className="border-line bg-bg hover:border-accent aria-pressed:border-accent aria-pressed:bg-field aria-pressed:ring-accent cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs aria-pressed:ring-1 motion-safe:transition-colors motion-safe:duration-150"
                  >
                    {skill.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {/* Always mounted, so screen readers announce every change of selection. */}
      <div role="status" className="border-line mt-6 border-t pt-4">
        {selected ? (
          <div key={selected.id} className="view">
            <p className="mb-2 text-sm">
              <strong>{selected.name}</strong> {usedInLabel}:
            </p>
            <ul className="grid gap-1.5 text-sm">
              {selected.usedIn.map((use) => (
                <li key={use.slug}>
                  <Link
                    href={use.href}
                    className="border-line bg-bg hover:border-accent flex flex-wrap items-baseline justify-between gap-x-2.5 rounded-md border px-2.5 py-1.5"
                  >
                    <span>{use.label}</span>{" "}
                    <small className="text-mute font-mono text-[11px]">
                      {use.detail}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-mute text-sm">{hint}</p>
        )}
      </div>
    </>
  );
}
