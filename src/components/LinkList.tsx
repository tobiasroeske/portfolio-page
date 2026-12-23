import type { ReactNode } from "react";
import type { Entry } from "@/content/entries";

export const linkClass =
  "border-line bg-bg hover:border-accent inline-block rounded-md border px-2.5 py-1";

/** Links of an entry; `children` are extra list items in front. */
export function LinkList({
  links,
  children,
}: {
  links: Entry["links"];
  children?: ReactNode;
}) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2 text-sm">
      {children}
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            download={l.download || undefined}
            {...(l.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={linkClass}
          >
            {l.label}
            {l.href.startsWith("http") && <span aria-hidden="true"> ↗</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
