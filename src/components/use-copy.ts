import { useEffect, useState } from "react";
import type { Content } from "@/content/schema";

/**
 * Copies text to the clipboard. `result` says how that went, for a few seconds,
 * to be shown and announced.
 */
export function useCopy(labels: Content["ui"]["palette"]) {
  const [result, setResult] = useState("");

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(""), 2500);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy(text: string) {
    // Emptied first, so copying twice is announced twice.
    setResult("");
    try {
      await navigator.clipboard.writeText(text);
      setResult(labels.copied);
    } catch {
      setResult(labels.copyFailed);
    }
  }

  return { result, copy };
}
