/** Umami website id; only set in the production environment. Without it nothing is tracked. */
export const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || undefined;

/** Everything that is tracked besides page views, with the data sent along. */
type Events = {
  "application-link": { via: string };
  "cv-download": { file: string };
  "case-study-open": { slug: string };
  /** `target` is the id of the result or action, never what was typed. */
  "palette-use": { target: string };
};

type SendEvent = <Name extends keyof Events>(
  name: Name,
  data: Events[Name],
) => void;

declare global {
  interface Window {
    umami?: { track: SendEvent };
  }
}

/** Events from before the Umami script has loaded. */
let waiting: (() => void)[] = [];

export const track: SendEvent = (name, data) => {
  if (!websiteId) return;
  if (window.umami) window.umami.track(name, data);
  else waiting.push(() => window.umami?.track(name, data));
};

const sentOnce = new Set<string>();

/**
 * Like `track`, but only the first time per page load: switching the locale
 * mounts everything anew, and going back does so again.
 */
export const trackOnce: SendEvent = (name, data) => {
  const key = JSON.stringify([name, data]);
  if (sentOnce.has(key)) return;
  sentOnce.add(key);
  track(name, data);
};

/** Sends the waiting events; called once the Umami script has loaded. */
export function sendWaiting() {
  const events = waiting;
  waiting = [];
  events.forEach((send) => send());
}

/** The company an application link (`?via=…`) was made for. */
export function readVia(query: string): string | undefined {
  return new URLSearchParams(query).get("via")?.trim() || undefined;
}
