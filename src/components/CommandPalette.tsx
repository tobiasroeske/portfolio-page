"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { track } from "@/analytics/track";
import {
  filterPalette,
  type PaletteGroup,
  type PaletteItem,
} from "@/content/palette-filter";
import type { Content } from "@/content/schema";
import type { Locale } from "@/i18n/routing";
import { opensElsewhere, useLocaleSwitch } from "./LocaleSwitch";
import { useCopy } from "./use-copy";
import { PALETTE_ID, openPalette } from "./palette-dialog";
import { toggleTheme } from "./ThemeToggle";

const LIST_ID = "command-palette-list";
const optionId = (item: PaletteItem) => `command-palette-${item.id}`;

/**
 * Where the focus goes once the next page is there. Outlives the component,
 * which is mounted anew when the locale changes.
 */
let pendingFocus: string | null = null;

const focusAfterNavigation = (selector: string) => {
  pendingFocus = selector;
};

/** How to find an element again that can take the focus, if at all. */
function selectorOf(element: Element | null): string | undefined {
  if (element?.id) return `[id="${element.id}"]`;
  const opener = `[aria-controls=${PALETTE_ID}]`;
  return element?.matches(opener) ? opener : undefined;
}

const focus = (selector: string) =>
  document.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });

/**
 * The Command Palette as a modal overlay: a search field that keeps the focus,
 * and the results, chosen with the arrow keys. It only adds a way to places
 * that are reachable without it.
 */
export function CommandPalette({
  groups,
  locale,
  labels,
}: {
  groups: PaletteGroup[];
  locale: Locale;
  labels: Content["ui"]["palette"];
}) {
  const pathname = usePathname();
  const localeSwitch = useLocaleSwitch(locale);
  const { result: copyResult, copy } = useCopy(labels);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const shown = filterPalette(groups, query);
  const items = shown.flatMap((group) => group.items);
  const current = items[active];

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
      if (e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      openPalette();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!pendingFocus) return;
    focus(pendingFocus);
    pendingFocus = null;
  }, [pathname]);

  const close = () => dialogRef.current?.close();

  function choose(index: number) {
    setActive(index);
    const item = items[index];
    if (item)
      document
        .getElementById(optionId(item))
        ?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      // Otherwise the search field only empties itself.
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // The page behind is inert, but Tab would still leave for the browser.
      const stops = [
        ...e.currentTarget.querySelectorAll<HTMLElement>("input, [data-stop]"),
      ];
      const at = stops.indexOf(document.activeElement as HTMLElement);
      const step = e.shiftKey ? -1 : 1;
      e.preventDefault();
      stops.at((at + step) % stops.length)?.focus();
    }
  }

  function onSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      if (items.length) choose((active + step + items.length) % items.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      // Holding the key down must not run an action again and again.
      if (current && !e.repeat)
        document.getElementById(optionId(current))?.click();
    }
  }

  /** Closes and moves the focus to what was chosen. */
  function follow(e: MouseEvent, href: string) {
    if (opensElsewhere(e)) return;
    close();
    const [path, hash] = href.split("#");
    // A tab of the stage can take the focus, and so can a section (tabIndex -1).
    const target = hash ? `#${hash}` : "main";
    if (path === pathname) requestAnimationFrame(() => focus(target));
    else focusAfterNavigation(target);
  }

  function option(item: PaletteItem) {
    const index = items.indexOf(item);
    const props = {
      id: optionId(item),
      role: "option",
      "aria-selected": index === active,
      tabIndex: -1,
      onMouseMove: () => setActive(index),
      className: optionClass,
    } as const;
    const content = (
      <>
        <span>{item.label}</span>
        <small className="text-mute text-xs whitespace-nowrap">
          {item.kind === "copy" ? copyResult : item.hint}
          {index === active && <span aria-hidden="true"> ↵</span>}
        </small>
      </>
    );
    const used = () => track("palette-use", { target: item.id });

    switch (item.kind) {
      case "place": {
        const onClick = (e: MouseEvent) => {
          used();
          follow(e, item.href);
        };
        const [path, hash] = item.href.split("#");
        // On the page itself only a real anchor makes the stage follow the hash.
        return hash && path === pathname ? (
          <a {...props} href={`#${hash}`} onClick={onClick}>
            {content}
          </a>
        ) : (
          <Link {...props} href={item.href} onClick={onClick}>
            {content}
          </Link>
        );
      }
      case "locale":
        return (
          <Link
            {...props}
            {...localeSwitch}
            onClick={(e) => {
              used();
              if (!opensElsewhere(e)) {
                close();
                // The page is built anew; go back to the same place on it.
                const back = selectorOf(document.activeElement);
                if (back) focusAfterNavigation(back);
              }
              localeSwitch.onClick(e);
            }}
          >
            {content}
          </Link>
        );
      case "download":
      case "external":
        return (
          <a
            {...props}
            href={item.href}
            {...(item.kind === "download"
              ? { download: true }
              : { target: "_blank", rel: "noopener noreferrer" })}
            onClick={() => {
              used();
              close();
            }}
          >
            {content}
          </a>
        );
      case "theme":
      case "copy":
        return (
          <button
            {...props}
            type="button"
            onClick={() => {
              used();
              if (item.kind === "copy") void copy(item.text);
              else toggleTheme();
            }}
          >
            {content}
          </button>
        );
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id={PALETTE_ID}
      aria-label={labels.dialog}
      onKeyDown={onKeyDown}
      // The arrow keys belong to the search field, so a click must not take
      // the focus from it.
      onMouseDown={(e) => {
        if (!(e.target instanceof HTMLInputElement)) e.preventDefault();
      }}
      // A click on the backdrop hits the dialog itself.
      onClick={(e) => e.target === e.currentTarget && close()}
      onClose={() => {
        setQuery("");
        setActive(0);
      }}
      className="border-line bg-panel text-fg mx-auto mt-[10dvh] max-h-[80dvh] w-[min(560px,calc(100%-24px))] flex-col overflow-hidden rounded-2xl border p-0 shadow-2xl backdrop:bg-black/50 open:flex"
    >
      <div className="border-line has-[input:focus]:outline-accent flex items-center gap-2 border-b p-2 has-[input:focus]:outline-2 has-[input:focus]:-outline-offset-2">
        {/* 16px: iOS zooms into fields with smaller text. */}
        <input
          type="search"
          role="combobox"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onSearchKeyDown}
          aria-label={labels.search}
          aria-expanded={items.length > 0}
          aria-controls={LIST_ID}
          aria-activedescendant={current && optionId(current)}
          aria-autocomplete="list"
          placeholder={labels.search}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
          className="placeholder:text-mute min-h-11 min-w-0 flex-1 bg-transparent px-2 text-base outline-none!"
        />
        <button
          type="button"
          data-stop
          onClick={close}
          className="bg-field min-h-11 cursor-pointer rounded-[10px] px-3 text-sm hover:underline"
        >
          {labels.close}
        </button>
      </div>
      {/* Two regions: with one, the hits would be announced again after copying. */}
      <p role="status" className="sr-only">
        {query.trim() &&
          (items.length
            ? `${labels.results}: ${items.length}`
            : labels.noResults)}
      </p>
      <p role="status" className="sr-only">
        {copyResult && `${labels.copyEmail}: ${copyResult}`}
      </p>
      <div
        role="listbox"
        id={LIST_ID}
        aria-label={labels.results}
        hidden={items.length === 0}
        tabIndex={-1}
        className="overflow-auto p-1.5"
      >
        {shown.map((group) => (
          <div key={group.id} role="group" aria-label={group.label}>
            <p
              aria-hidden="true"
              className="text-mute px-3 pt-3 pb-1 text-xs font-semibold"
            >
              {group.label}
            </p>
            {group.items.map((item) => (
              <div key={item.id} role="presentation">
                {option(item)}
              </div>
            ))}
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <p className="text-mute px-4 py-4 text-sm">{labels.noResults}</p>
      )}
    </dialog>
  );
}

const optionClass =
  "aria-selected:bg-field aria-selected:ring-accent flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 text-left text-[15px] aria-selected:ring-1 aria-selected:ring-inset forced-colors:aria-selected:border-2";
