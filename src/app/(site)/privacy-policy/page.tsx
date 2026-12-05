import { LegalPage } from "@/components/sections/LegalPage";
import { privacyPolicy, privacyPolicyFor } from "@/content/legal";
import { gaMeasurementId } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  // States whether Google Analytics is in use, so the policy always matches the site.
  return <LegalPage doc={privacyPolicyFor({ analytics: Boolean(gaMeasurementId()) })} />;
}
