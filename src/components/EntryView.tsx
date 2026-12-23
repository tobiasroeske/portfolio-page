import Image from "next/image";
import type { ReactNode } from "react";
import type { Entry } from "@/content/entries";

export function EntryView({
  entry,
  allContentLabel,
  children,
}: {
  entry: Entry;
  allContentLabel: string;
  children?: ReactNode;
}) {
  return (
    <article className="view max-w-[64ch]">
      <a
        href="#inhalte"
        className="border-line bg-panel hover:border-accent mb-4 inline-block rounded-md border px-2.5 py-1 text-[13px] md:hidden"
      >
        ☰ {allContentLabel}
      </a>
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
      <p className="text-accent mb-2 font-mono text-[11px] font-medium tracking-[0.08em] uppercase">
        {entry.eyebrow}
      </p>
      <h1 className="mb-2 text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance">
        {entry.title}
      </h1>
      <p className="text-mute mb-5">{entry.subtitle}</p>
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
      {entry.tags.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-1.5 font-mono text-xs">
          {entry.tags.map((t) => (
            <li
              key={t}
              className="border-line bg-bg text-mute rounded-md border px-2 py-0.5"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
      {entry.links.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2 text-sm">
          {entry.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                download={l.download || undefined}
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="border-line bg-bg hover:border-accent inline-block rounded-md border px-2.5 py-1"
              >
                {l.label}
                {l.href.startsWith("http") && (
                  <span aria-hidden="true"> ↗</span>
                )}
              </a>
            </li>
          ))}
        </ul>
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
