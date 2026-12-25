"use client";

import {
  useLayoutEffect,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { PanelOpenContext } from "@/components/panel-open";
import type { StageProject } from "@/content/schema";

type Slug = StageProject["slug"];

/**
 * The projects as tabs. Every tab carries its slug as id, so `#<slug>` leads
 * to it even without JavaScript; the panels are all in the HTML.
 */
export function Stage({
  label,
  projects,
  demos,
  links,
}: {
  label: string;
  projects: readonly [StageProject, ...StageProject[]];
  demos: Partial<Record<Slug, ReactNode>>;
  /** Below the text of a project, e.g. the way to its case study. */
  links: Partial<Record<Slug, ReactNode>>;
}) {
  const [open, setOpen] = useState<Slug>(projects[0].slug);
  const [switched, setSwitched] = useState(false);

  useLayoutEffect(() => {
    const followHash = () => {
      const linked = projects.find((p) => `#${p.slug}` === location.hash);
      if (linked) setOpen(linked.slug);
    };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [projects]);

  const select = (slug: Slug) => {
    setOpen(slug);
    setSwitched(true);
    // Keeps the address shareable, without an entry in the history or a jump.
    window.history.replaceState(null, "", `#${slug}`);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const current = projects.findIndex((p) => p.slug === open);
    const target = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: -1,
    }[e.key];
    // With a modifier the key belongs to the browser, e.g. Alt+Left goes back.
    if (target === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const { slug } = projects.at(target % projects.length)!;
    select(slug);
    document.getElementById(slug)?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex gap-1"
      >
        {projects.map(({ slug, name }) => (
          <button
            key={slug}
            type="button"
            role="tab"
            id={slug}
            aria-selected={slug === open}
            aria-controls={`${slug}-panel`}
            tabIndex={slug === open ? 0 : -1}
            onClick={() => select(slug)}
            className="aria-selected:bg-panel min-h-13 cursor-pointer rounded-t-xl px-[clamp(4px,6vw-15px,22px)] text-[clamp(12px,3.75vw,17px)] font-semibold whitespace-nowrap not-aria-selected:hover:underline forced-colors:aria-selected:border-2"
          >
            {name}
          </button>
        ))}
      </div>
      {projects.map(({ slug, title, body }) => (
        <div
          key={slug}
          role="tabpanel"
          id={`${slug}-panel`}
          aria-labelledby={slug}
          tabIndex={0}
          hidden={slug !== open}
          className={`bg-panel rounded-[20px] rounded-tl-none p-[clamp(20px,3vw,44px)] ${switched ? "appear" : ""}`}
        >
          <div className="flex flex-wrap gap-[clamp(24px,4vw,64px)]">
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
              <h2 className="text-[32px] leading-[1.1] font-bold text-balance">
                {title}
              </h2>
              {body.map((text) => (
                <p key={text} className="max-w-[62ch]">
                  {text}
                </p>
              ))}
              {links[slug]}
            </div>
            <PanelOpenContext value={slug === open}>
              {demos[slug]}
            </PanelOpenContext>
          </div>
        </div>
      ))}
    </>
  );
}
