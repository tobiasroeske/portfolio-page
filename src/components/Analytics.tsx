"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  readVia,
  sendWaiting,
  track,
  trackOnce,
  websiteId,
} from "@/analytics/track";

/** Cookieless Umami tracking; renders nothing unless a website id is set. */
export function Analytics() {
  useEffect(() => {
    const via = readVia(location.search);
    if (via) trackOnce("application-link", { via });

    // One listener for every CV link: home page, launcher header, list and contact page.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest("a[download]");
      const file = link?.getAttribute("href");
      if (file) track("cv-download", { file });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!websiteId) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      // Anchors lead to a section or open the mobile list, not to another page.
      data-exclude-hash="true"
      onLoad={sendWaiting}
    />
  );
}
