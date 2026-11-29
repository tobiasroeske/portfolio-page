"use client";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ??
      (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage may be blocked; the choice then lasts for this page view only.
    }
  }

  return (
    <button type="button" onClick={toggle} className={buttonClass}>
      {label}
    </button>
  );
}

export const buttonClass =
  "rounded-md border border-line bg-panel px-2.5 py-1 text-[13px] hover:border-accent";
