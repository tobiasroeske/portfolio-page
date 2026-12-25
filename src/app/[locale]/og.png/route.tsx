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

/** The light theme of `globals.css`; the image renderer has no CSS variables. */
const color = {
  bg: "#dbeaf4",
  fg: "#10232f",
  mute: "#3f5666",
  line: "#c3dcea",
  accent: "#155f86",
};

/** Link preview image of the locale, rendered at build time. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { name, role, home } = getContent(await resolveLocale(params));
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
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 34, color: color.accent }}>
          {`${name} · ${role} · ${home.region}`}
        </div>
        <div
          style={{
            fontSize: 80,
            lineHeight: 1.1,
            letterSpacing: -3,
            marginTop: 32,
          }}
        >
          {home.hero.title}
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
          {[home.nav.projects, home.nav.about, home.nav.contact].join(" · ")}
        </div>
        <div>{new URL(siteUrl).host}</div>
      </div>
    </div>,
    ogImageSize,
  );
}
