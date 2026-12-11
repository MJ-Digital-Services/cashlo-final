"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { DEFAULT_REGISTRATION_FEE, formatRupees } from "@/lib/api/distributor";

// Closing CTA from the client's brief (2026-12-11). The brief called the fee
// a "Distributor Registration Investment"; worded here as a registration fee,
// since "investment" beside income estimates reads as a promised return.
export default function DistributorFinalCta() {
  const scope = useScrollReveal();
  const fee = formatRupees(DEFAULT_REGISTRATION_FEE.totalAmount);

  return (
    <section ref={scope} className="bg-brand py-16 sm:py-20">
      <Container className="mx-auto max-w-2xl text-center">
        <div data-reveal>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Become a Cashlo Distributor for Just {fee}!
          </h2>
          <p className="mt-4 text-white/80">
            Start your journey as an authorized Cashlo Distributor with a one-time distributor registration fee
            of just {fee}. Build your own customer and merchant network and grow your digital business with
            Cashlo.
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/70">Join Cashlo Today!</p>
          <p className="mt-2 text-white/80">
            One PIN Code. One Distributor. Multiple Income Opportunities.
          </p>
          <Link
            href="/become-distributor/choose"
            className="mt-7 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand shadow-sm transition-transform hover:scale-[1.03]"
          >
            Become a Distributor — {fee}
          </Link>
          <p className="mt-6 text-sm font-semibold text-white">Cashlo – Payment bhi, Kamai bhi!</p>
        </div>
      </Container>
    </section>
  );
}
