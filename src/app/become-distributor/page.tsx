import DistributorHero from "@/components/sections/become-distributor/DistributorHero";
import DistributorTrustHighlights from "@/components/sections/become-distributor/DistributorTrustHighlights";
import DistributorModel from "@/components/sections/become-distributor/DistributorModel";
import DistributorEarnings from "@/components/sections/become-distributor/DistributorEarnings";
import DistributorAbout from "@/components/sections/become-distributor/DistributorAbout";
import DistributorHowItWorks from "@/components/sections/become-distributor/DistributorHowItWorks";
import DistributorWhoCanApply from "@/components/sections/become-distributor/DistributorWhoCanApply";
import DistributorFinalCta from "@/components/sections/become-distributor/DistributorFinalCta";
import { breadcrumbSchema, jsonLdScript, SITE_URL, SITE_NAME, SITE_OG_IMAGE } from "@/lib/schema";
import type { Metadata } from "next";

const title = "Become a Distributor | Cashlo";
const description = "One PIN code, one distributor. Become an authorized Cashlo Distributor for a one-time ₹6,490 and earn commission on eligible transactions by the customers and merchants in your PIN code.";
const url = `${SITE_URL}/become-distributor`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: "index,follow",
  openGraph: { title, description, url, siteName: SITE_NAME, type: "website", images: [{ url: SITE_OG_IMAGE, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_OG_IMAGE] },
};

export default function BecomeDistributorPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Become a Distributor", url }]))}
      />
      {/* Content follows the client's distributor-page brief (2026-12-11):
          model → services → earnings example → benefits → how to join → CTA */}
      <DistributorHero />
      <DistributorTrustHighlights />
      <DistributorModel />
      <DistributorEarnings />
      <DistributorAbout />
      <DistributorHowItWorks />
      <DistributorWhoCanApply />
      {/* Closing CTA band — sends people to /become-distributor/choose
          (new registration, or existing ₹1,180 bookers' final payment) */}
      <DistributorFinalCta />
    </main>
  );
}