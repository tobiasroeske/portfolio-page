import { ViewTransition, type ReactNode } from "react";

/** Head of the detail pane; `children` go between the list button and the title. */
export function EntryHeader({
  allContentLabel,
  eyebrow,
  title,
  subtitle,
  transitionName,
  children,
}: {
  allContentLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Same name on two pages: the title block moves from one to the other. */
  transitionName?: string;
  children?: ReactNode;
}) {
  const heading = (
    <div>
      <p className="text-accent mb-2 font-mono text-[11px] font-medium tracking-[0.08em] uppercase">
        {eyebrow}
      </p>
      <h1 className="mb-2 text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance">
        {title}
      </h1>
      <p className="text-mute mb-5">{subtitle}</p>
    </div>
  );
  return (
    <>
      <a
        href="#inhalte"
        className="border-line bg-panel hover:border-accent mb-4 inline-block rounded-md border px-2.5 py-1 text-[13px] md:hidden"
      >
        ☰ {allContentLabel}
      </a>
      {children}
      {transitionName ? (
        <ViewTransition name={transitionName} share="morph" default="none">
          {heading}
        </ViewTransition>
      ) : (
        heading
      )}
    </>
  );
}
