/**
 * Whether this is a non-production deployment (local development, Vercel
 * previews). Such deployments are kept out of search engines: noindex,
 * robots.txt disallow-all and an empty sitemap. It never changes what a
 * page shows. CONTENT_REVIEW_MODE=true/false overrides the detection.
 */
export function isPreviewDeployment(): boolean {
  const flag = process.env.CONTENT_REVIEW_MODE?.trim().toLowerCase();
  if (flag === "true" || flag === "1") return true;
  if (flag === "false" || flag === "0") return false;
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV !== "production";
  return process.env.NODE_ENV !== "production";
}

/**
 * The official website. In production every canonical URL, the sitemap,
 * robots.txt and the structured data use this origin: https, with www. The
 * apex domain and the vercel.app address redirect here.
 */
export const PRODUCTION_ORIGIN = "https://www.genesislifesciences.in";

/**
 * Canonical origin, without a trailing slash. NEXT_PUBLIC_SITE_URL overrides
 * it. Otherwise production uses PRODUCTION_ORIGIN, Vercel previews use the
 * project's production address, and local builds use localhost, so
 * canonicals never point at a preview or vercel.app URL in production.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_ORIGIN;
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/+$/, "")}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export const googleSiteVerification = () => process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

/**
 * Google Analytics 4 measurement ID (G-XXXXXXXXXX), read from
 * NEXT_PUBLIC_GA_MEASUREMENT_ID. Analytics loads only on the production site,
 * and only when a well-formed ID is set.
 */
export function gaMeasurementId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim().toUpperCase();
  if (!id || !/^G-[A-Z0-9]{4,}$/.test(id) || isPreviewDeployment()) return undefined;
  return id;
}
