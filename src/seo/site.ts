/**
 * Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every build, previews included, to
 * the production domain. A custom domain is therefore picked up without a change here.
 */
export function resolveSiteUrl(productionHost: string | undefined): string {
  return `https://${productionHost || "portfolio-page-umber-six.vercel.app"}`;
}

export const siteUrl = resolveSiteUrl(
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
);
