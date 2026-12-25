"use client";

import { useSyncExternalStore } from "react";
import { PALETTE_ID, openPalette } from "./palette-dialog";

const noSubscription = () => () => {};

/** Opens the Command Palette; the way in without a keyboard. */
export function PaletteButton({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  const shortcut = useSyncExternalStore(
    noSubscription,
    () => (/Mac|iP(hone|ad)/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "Ctrl K",
  );
  return (
    <button
      type="button"
      onClick={openPalette}
      aria-haspopup="dialog"
      aria-controls={PALETTE_ID}
      aria-keyshortcuts="Meta+K Control+K"
      className={`gap-2 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-4 fill-none stroke-current stroke-2 sm:hidden"
      >
        <circle cx="7" cy="7" r="5" />
        <path d="m11 11 4 4" />
      </svg>
      {/* On a phone only the icon shows, so that the header stays one row. */}
      <span className="max-sm:sr-only">{label}</span>
      <kbd
        aria-hidden="true"
        className="border-line text-mute rounded border px-1.5 font-mono text-[11px] max-md:hidden"
      >
        {shortcut}
      </kbd>
    </button>
  );
}
