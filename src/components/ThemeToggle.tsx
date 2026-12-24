"use client";

import { useLayoutEffect } from "react";

/** The choice of this visit or, set by the theme script, of an earlier one. */
let chosenTheme: string | undefined;

export function toggleTheme() {
  const root = document.documentElement;
  const current =
    root.dataset.theme ??
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  chosenTheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage may be blocked; the choice then lasts for this page view only.
  }
}

export function ThemeToggle({ label }: { label: string }) {
  // Switching the locale renders a new <html> without the attribute, and the
  // theme script only runs on a full page load.
  useLayoutEffect(() => {
    const root = document.documentElement;
    chosenTheme ??= root.dataset.theme;
    if (chosenTheme) root.dataset.theme = chosenTheme;
  }, []);

  return (
    <button type="button" onClick={toggleTheme} className={buttonClass}>
      {label}
    </button>
  );
}

export const buttonClass =
  "rounded-md border border-line bg-panel px-2.5 py-1 text-[13px] hover:border-accent";
