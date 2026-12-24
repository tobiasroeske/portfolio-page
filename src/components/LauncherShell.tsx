"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { SEARCH_ID, restoreFocus } from "./EntryList";

/**
 * Below md the launcher shows either the detail or the list fullscreen. The
 * list opens via the `#inhalte` hash (so browser-back closes it) and closes
 * on any navigation to another entry. ⌘K / Ctrl+K focuses the search and opens
 * the list for it if needed.
 */
export function LauncherShell({
  nav,
  children,
}: {
  nav: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [listOpen, setListOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const [navigated, setNavigated] = useState(false);

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setNavigated(true);
    setListOpen(false);
  }

  useEffect(() => {
    const sync = () => setListOpen(location.hash === "#inhalte");
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(restoreFocus, [listOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
      if (e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      const search = document.getElementById(SEARCH_ID) as HTMLInputElement;
      if (!search.checkVisibility()) {
        // The hash comes first: navigating to it would drop the focus again.
        location.hash = "#inhalte";
        flushSync(() => setListOpen(true));
      }
      search.focus();
      search.select();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      data-list={listOpen}
      data-navigated={navigated}
      onClickCapture={(e) => {
        // Picking the already-open entry changes no path, so close explicitly.
        // Actions such as the CV download leave the list open.
        const link = (e.target as Element).closest("#inhalte a");
        if (link && !link.hasAttribute("data-action")) setListOpen(false);
      }}
      className="group border-line bg-panel grid min-h-0 flex-1 overflow-hidden rounded-xl border shadow-[0_24px_60px_-24px_rgb(0_0_0/0.5)] md:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]"
    >
      {nav}
      <main
        tabIndex={0}
        className="min-w-0 overflow-auto px-[clamp(20px,4vw,48px)] py-8 -outline-offset-2! group-data-[list=true]:hidden md:group-data-[list=true]:block"
      >
        {children}
      </main>
    </div>
  );
}
