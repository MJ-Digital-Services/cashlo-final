import CustomerHero from "@/components/sections/become-customer/CustomerHero";
import CustomerServices from "@/components/sections/become-customer/CustomerServices";
import CustomerHowToStart from "@/components/sections/become-customer/CustomerHowToStart";
import CustomerFinalCta from "@/components/sections/become-customer/CustomerFinalCta";
import { breadcrumbSchema, jsonLdScript, SITE_URL, SITE_NAME, SITE_OG_IMAGE } from "@/lib/schema";
import type { Metadata } from "next";

const title = "Become a Customer | Cashlo";
const description =
  "Recharge, pay electricity and utility bills, book flights, buses and hotels, and earn rewards with Refer & Earn — all in the Cashlo app. Free to join on Google Play.";
const url = `${SITE_URL}/become-customer`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: "index,follow",
  openGraph: { title, description, url, siteName: SITE_NAME, type: "website", images: [{ url: SITE_OG_IMAGE, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_OG_IMAGE] },
};

// Customers sign up inside the Cashlo app — every CTA on this page goes
// straight to the Play Store (client decision, 2026-12-11). No form.
export default function BecomeCustomerPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Become a Customer", url }]))}
      />
      <CustomerHero />
      <CustomerServices />
      <CustomerHowToStart />
      <CustomerFinalCta />
    </main>
  );
}
