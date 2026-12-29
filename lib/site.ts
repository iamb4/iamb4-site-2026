export const SITE_NAME = "Brian Forstat";

export const SITE_TITLE = "Brian Forstat · Software engineer in San Francisco";

export const SITE_DESCRIPTION =
  "Portfolio of Brian Forstat, a software engineer in San Francisco: product platforms, design systems and websites, plus some earlier brand and design work.";

/**
 * The address this deployment is served from, for the absolute links that
 * sitemaps, canonical links and preview images need. Vercel sets both
 * variables; the production one changes to the custom domain by itself once
 * iamb4.com points at Vercel (and the site is redeployed).
 */
export function siteUrl(
  env: Record<string, string | undefined> = process.env,
): URL {
  const host =
    env.VERCEL_ENV === "production"
      ? env.VERCEL_PROJECT_PRODUCTION_URL
      : env.VERCEL_URL;
  return new URL(host ? `https://${host}` : "http://localhost:3000");
}
