"use client";

import { useEffect } from "react";
import { track } from "@/analytics/track";

/** Counts the case study as opened, whichever link or address led to it. */
export function TrackCaseStudy({ slug }: { slug: string }) {
  useEffect(() => track("case-study-open", { slug }), [slug]);
  return null;
}
