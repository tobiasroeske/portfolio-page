"use client";

import { useEffect } from "react";
import { trackOnce } from "@/analytics/track";

/** Counts the case study as opened (once per page load), whichever link or address led to it. */
export function TrackCaseStudy({ slug }: { slug: string }) {
  useEffect(() => trackOnce("case-study-open", { slug }), [slug]);
  return null;
}
