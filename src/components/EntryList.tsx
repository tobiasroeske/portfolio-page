"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { track } from "@/analytics/track";
import type { Content } from "@/content/schema";
import {
  filterPalette,
  type PaletteGroup,
  type PaletteItem,
} from "@/content/palette-filter";
import type { Locale } from "@/i18n/routing";
import { opensElsewhere, useLocaleSwitch } from "./LocaleSwitch";
import { useSkillSelection } from "./SkillSelection";
import { toggleTheme } from "./ThemeToggle";

/** The shell focuses the search by this id when ⌘K / Ctrl+K is pressed. */
export const SEARCH_ID = "palette-search";

/** Switching the locale mounts a new list, which takes the focus over from the old one. */
let pendingFocus: string | null = null;

/** Called by the shell, which knows when the list is visible; hidden rows cannot take focus. */
export function restoreFocus() {
  const target = pendingFocus && document.getElementById(pendingFocus);
  if (!target || !target.checkVisibility()) return;
  target.focus();
  pendingFocus = null;
}

const noSubscription = () => () => {};

/** The launcher list with the Command Palette: search field, entries and actions. */
export function EntryList({
  groups,
  locale,
  labels,
}: {
  groups: PaletteGroup[];
  locale: Locale;
  labels: Content["ui"]["palette"];
}) {
  const pathname = usePathname();
  const { selected } = useSkillSelection();
  const localeSwitch = useLocaleSwitch(locale);
  const [query, setQuery] = useState("");
  const [copyResult, setCopyResult] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const shortcut = useSyncExternalStore(
    noSubscription,
    () => (/Mac|iP(hone|ad)/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "Ctrl K",
  );

  useEffect(() => {
    if (!copyResult) return;
    const timer = setTimeout(() => setCopyResult(""), 2500);
    return () => clearTimeout(timer);
  }, [copyResult]);

  const searching = query.trim() !== "";
  const shown = filterPalette(groups, query);
  const count = shown.reduce((sum, group) => sum + group.items.length, 0);
  const topHit = searching ? shown[0]?.items[0] : undefined;

  const rows = () =>
    Array.from(
      listRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [],
    );

  function clear() {
    setQuery("");
    inputRef.current?.focus();
  }

  function onSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      rows()[0]?.focus();
    } else if (e.key === "Enter" && topHit) {
      e.preventDefault();
      // Holding the key down must not run an action again and again.
      if (!e.repeat) rows()[0]?.click();
    } else if (e.key === "Escape") {
      e.preventDefault();
      clear();
    }
  }

  function onListKeyDown(e: KeyboardEvent<HTMLUListElement>) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") {
      e.preventDefault();
      clear();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const all = rows();
      const at = all.indexOf(document.activeElement as HTMLElement);
      if (at === -1) return;
      e.preventDefault();
      if (e.key === "ArrowDown") all[at + 1]?.focus();
      else (all[at - 1] ?? inputRef.current)?.focus();
    } else if (e.key.length === 1 && e.key !== " ") {
      // Typing on a row goes on with the search; the key lands in the field.
      inputRef.current?.focus();
    }
  }

  /**
   * Opening a search result ends the search and moves on to the detail. Without
   * a search the focus stays in the list, unless the list closes (mobile).
   */
  function onOpen(e: MouseEvent) {
    if (opensElsewhere(e)) return;
    setQuery("");
    // On mobile the detail is hidden until the list has closed.
    requestAnimationFrame(() => {
      if (searching || !inputRef.current?.checkVisibility())
        document.querySelector("main")?.focus({ preventScroll: true });
    });
  }

  async function copy(text: string) {
    // Emptied first, so copying twice is announced twice.
    setCopyResult("");
    try {
      await navigator.clipboard.writeText(text);
      setCopyResult(labels.copied);
    } catch {
      setCopyResult(labels.copyFailed);
    }
  }

  /** The list is also the plain navigation: only results and actions are palette use. */
  function trackPaletteUse(item: PaletteItem) {
    if (searching || item.kind !== "entry")
      track("palette-use", { target: item.id });
  }

  function row(item: PaletteItem) {
    const hint = item.kind === "copy" ? copyResult : item.hint;
    const content = (
      <>
        <span>{item.label}</span>
        <small className="text-mute font-mono text-[11px] whitespace-nowrap">
          {hint}
          {item === topHit && <span aria-hidden="true"> ↵</span>}
        </small>
      </>
    );
    switch (item.kind) {
      case "entry": {
        // On the case study its project stays marked, but is not the page itself.
        const current =
          pathname === item.href
            ? "page"
            : pathname === item.caseStudyHref
              ? "true"
              : undefined;
        const highlighted = selected?.usedIn.some(
          (use) => use.slug === item.slug,
        );
        return (
          <Link
            href={item.href}
            aria-current={current}
            data-highlighted={highlighted || undefined}
            onClick={onOpen}
            className={rowClass}
          >
            {content}
          </Link>
        );
      }
      case "locale":
        return (
          <Link
            id={item.id}
            data-action
            {...localeSwitch}
            onClick={(e) => {
              if (!opensElsewhere(e)) pendingFocus = item.id;
              localeSwitch.onClick(e);
            }}
            className={rowClass}
          >
            {content}
          </Link>
        );
      case "download":
        return (
          <a href={item.href} download data-action className={rowClass}>
            {content}
          </a>
        );
      case "external":
        return (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            data-action
            className={rowClass}
          >
            {content}
          </a>
        );
      case "theme":
        return (
          <button type="button" onClick={toggleTheme} className={rowClass}>
            {content}
          </button>
        );
      case "copy":
        return (
          <button
            type="button"
            onClick={() => copy(item.text)}
            className={rowClass}
          >
            {content}
          </button>
        );
    }
  }

  return (
    <>
      <search className="border-line focus-within:outline-accent flex items-center gap-2.5 rounded-tl-xl border-b px-3.5 py-2.5 focus-within:outline-2 focus-within:-outline-offset-2">
        {/* The whole bar shows the focus. 16px on mobile: iOS zooms into fields with smaller text. */}
        <input
          ref={inputRef}
          id={SEARCH_ID}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onSearchKeyDown}
          aria-label={labels.search}
          aria-controls="palette-list"
          aria-keyshortcuts="Meta+K Control+K"
          placeholder={labels.search}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
          className="placeholder:text-mute min-w-0 flex-1 bg-transparent text-base outline-none! md:text-sm"
        />
        <kbd
          aria-hidden="true"
          className="border-line bg-bg text-mute hidden rounded border px-1.5 font-mono text-[11px] md:block"
        >
          {shortcut}
        </kbd>
      </search>
      <p role="status" className="sr-only">
        {copyResult
          ? `${labels.copyEmail}: ${copyResult}`
          : searching &&
            (topHit
              ? `${labels.results}: ${count}. ↵ ${topHit.label} ${topHit.hint}`
              : labels.noResults)}
      </p>
      <ul
        ref={listRef}
        id="palette-list"
        className="flex-1 overflow-auto p-1.5"
        onKeyDown={onListKeyDown}
      >
        {shown.map((group) => (
          <li key={group.id}>
            <h2 className="text-mute px-2.5 pt-3 pb-1 font-mono text-[11px] font-medium tracking-[0.08em] uppercase">
              {group.label}
            </h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.id} onClick={() => trackPaletteUse(item)}>
                  {row(item)}
                </li>
              ))}
            </ul>
          </li>
        ))}
        {count === 0 && (
          <li className="text-mute px-2.5 py-3 text-sm">{labels.noResults}</li>
        )}
      </ul>
    </>
  );
}

const rowClass =
  "data-highlighted:bg-field data-highlighted:ring-accent hover:bg-field aria-[current]:bg-field aria-[current]:before:bg-accent relative flex w-full cursor-pointer items-baseline justify-between gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm aria-[current]:before:absolute aria-[current]:before:inset-y-1.5 aria-[current]:before:left-0 aria-[current]:before:w-0.5 aria-[current]:before:rounded data-highlighted:ring-1 data-highlighted:ring-inset motion-safe:transition motion-safe:duration-150";
