'use client';

import * as React from 'react';
import Hero from '@/components/sections/become-merchant/Hero';
import QuickActions from '@/components/sections/become-merchant/QuickActions';
import WhyJoin from '@/components/sections/become-merchant/WhyJoin';
import EarningsCalculator from '@/components/sections/become-merchant/EarningsCalculator';
import Benefits from '@/components/sections/become-merchant/Benefits';
import WhoCanJoin from '@/components/sections/become-merchant/WhoCanJoin';
import HowItWorks from '@/components/sections/become-merchant/HowItWorks';
import DashboardShowcase from '@/components/sections/become-merchant/DashboardShowcase';
import WhyMerchantsLove from '@/components/sections/become-merchant/WhyMerchantsLove';
import Testimonials from '@/components/sections/become-merchant/Testimonials';
import Faq from '@/components/sections/become-merchant/Faq';
import FinalCta from '@/components/sections/become-merchant/FinalCta';
import StickyMobileCta from '@/components/sections/become-merchant/StickyMobileCta';
import { CASHLO_PLAY_STORE_URL } from '@/lib/appLinks';

// Merchants sign up inside the Cashlo app, so every "Become a merchant" CTA
// goes straight to the Play Store (client decision, 2026-12-11: "form goes
// completely"). The on-page lead/registration forms, their callback modal and
// the FormSubmit email delivery added for them on 2026-11-14 were removed.
export default function BecomeMerchantClient() {
  const openPlayStore = React.useCallback(() => {
    window.open(CASHLO_PLAY_STORE_URL, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <main className="relative bg-white pb-24 lg:pb-0 dark:bg-[#0B1020]">
      <Hero />
      <QuickActions />
      <WhyJoin onBecomeMerchant={openPlayStore} />
      <EarningsCalculator onBecomeMerchant={openPlayStore} />
      <Benefits />
      <WhoCanJoin />
      <HowItWorks />
      <DashboardShowcase />
      <WhyMerchantsLove onBecomeMerchant={openPlayStore} />
      <Testimonials />
      <Faq />
      <FinalCta />

      <StickyMobileCta />
    </main>
  );
}
