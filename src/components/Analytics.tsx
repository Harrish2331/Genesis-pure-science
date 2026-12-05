import Script from "next/script";
import { gaMeasurementId } from "@/lib/env";

/**
 * Google Analytics 4: the site's one tracking script.
 *
 * Off until NEXT_PUBLIC_GA_MEASUREMENT_ID is set (Vercel → Project →
 * Settings → Environment Variables, Production), and never on previews.
 * It loads after the page is interactive, so it adds nothing to the first
 * paint. GA4's enhanced measurement (on by default) records page changes
 * made by client-side navigation, so one config call covers every page.
 *
 * Rendered on public pages only (SiteChrome); the dashboard is never tracked.
 */
export function Analytics() {
  const id = gaMeasurementId();
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
