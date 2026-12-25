import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";
import { locales } from "./src/i18n/routing";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** Addresses of the former launcher, by the place on the home page they lead to. */
const moved: [paths: string, anchor: string][] = [
  [
    ":path(professional-developer|junior-developer|frontend-internship|joypix|layback-surfcamp|education)",
    "weg",
  ],
  ["skills", "arbeit"],
  ["contact", "kontakt"],
  // Each project has its own anchor: it opens its tab on the stage.
  [":path(surfcamp-booking|llm-booking|ai-translator)", ":path"],
  [":path(theming-feature|monitoring-dashboard)", "projekte"],
  ["theming-feature/case-study", "projekte"],
];

const nextConfig: NextConfig = {
  async redirects() {
    const locale = `:locale(${locales.join("|")})`;
    return [
      { source: "/", destination: "/de", permanent: false },
      // Query parameters such as `?via=` are passed on by Next.js.
      ...moved.map(([path, anchor]) => ({
        source: `/${locale}/${path}`,
        destination: `/:locale#${anchor}`,
        permanent: true,
      })),
    ];
  },
};

export default withNextIntl(nextConfig);
