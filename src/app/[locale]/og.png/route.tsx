import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/resolve-locale";
import { locales } from "@/i18n/routing";
import { ogImageSize } from "@/seo/pages";
import { siteUrl } from "@/seo/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Colours of the former design, until #33 adapts the image; its renderer has no CSS variables. */
const color = {
  bg: "#0b0c0f",
  fg: "#e8e9ed",
  mute: "#8b8e99",
  line: "#23252d",
  hi: "#1c1f27",
  accent: "#7c83ff",
};

/** Link preview image of the locale, rendered at build time. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { name, role, location, about, ui } = getContent(
    await resolveLocale(params),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: color.fg,
        backgroundColor: color.bg,
        backgroundImage: `linear-gradient(180deg, ${color.hi}, ${color.bg} 60%)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 34, color: color.accent }}>
          {`${role} · ${location}`}
        </div>
        <div style={{ fontSize: 104, letterSpacing: -4, marginTop: 12 }}>
          {name}
        </div>
        <div
          style={{
            fontSize: 38,
            lineHeight: 1.4,
            color: color.mute,
            marginTop: 20,
          }}
        >
          {about.subtitle}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 28,
          color: color.mute,
          borderTop: `2px solid ${color.line}`,
          paddingTop: 32,
        }}
      >
        <div>
          {[ui.groups.timeline, ui.groups.projects, ui.groups.skills].join(
            " · ",
          )}
        </div>
        <div>{new URL(siteUrl).host}</div>
      </div>
    </div>,
    ogImageSize,
  );
}
