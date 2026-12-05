import type { NextConfig } from "next";

/**
 * Security headers applied to every response. A full script CSP would need
 * per-request nonces across the whole app; `frame-ancestors` and the headers
 * below cover click-jacking, MIME sniffing and referrer leakage without that.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  /**
   * The filesystem content driver resolves its directory at runtime, so the
   * tracer cannot scope those calls and would otherwise pull the whole
   * project — public/ and the client's source artwork included — into every
   * server function. Neither is ever read by server code.
   */
  outputFileTracingExcludes: {
    "/*": ["./public/**", "./source-assets/**", "./.data/**", "./tools/**", "./docs/**"],
    "/**": ["./public/**", "./source-assets/**", "./.data/**", "./tools/**", "./docs/**"],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // 90 is used for the logo artwork so fine edges stay crisp.
    qualities: [75, 90],
    localPatterns: [
      { pathname: "/brand/**", search: "" },
      { pathname: "/images/**", search: "" },
      { pathname: "/products/**", search: "" },
      { pathname: "/partners/**", search: "" },
      { pathname: "/certifications/**", search: "" },
      { pathname: "/placeholder/**", search: "" },
      { pathname: "/insights/**", search: "" },
      // Uploaded media served by the app (filesystem driver or private Blob).
      // The version lives in the path, so no query string is ever needed.
      { pathname: "/api/media/**", search: "" },
    ],
    remotePatterns: [
      // Vercel Blob public stores.
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/**" },
    ],
  },

  /**
   * Retired pages. Notices were withdrawn from the public site, and Axon
   * Surgicals is now presented within Our Focus → Surgicals; old links and
   * search results land on the right place instead of a 404.
   */
  async redirects() {
    return [
      /**
       * One address for the whole site. The project's vercel.app address
       * served a full duplicate of www.genesislifesciences.in; it now
       * forwards there permanently, path and query intact. (Vercel itself
       * sends http:// and the apex domain to https://www.) Preview and
       * per-deployment URLs use other host names and are unaffected.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: "genesis-pure-lifesciences.vercel.app" }],
        destination: "https://www.genesislifesciences.in/:path*",
        permanent: true,
      },
      { source: "/notices", destination: "/", permanent: true },
      { source: "/axon-surgicals", destination: "/our-focus#surgicals", permanent: true },
    ];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Brand artwork is fetched on every page (intro, page transitions):
        // let browsers reuse it for a week instead of revalidating each visit.
        source: "/brand/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        // Operator tool: never indexed, never cached by a shared cache.
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/api/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
