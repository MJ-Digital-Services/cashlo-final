"use client";

import { MapPin, Users, LayoutGrid, Network, Gift, Repeat } from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// "Why Become a Cashlo Distributor?" — the six points from the client's
// distributor-page brief (2026-12-11).
const benefits = [
  {
    icon: MapPin,
    title: "Exclusive PIN Code Distribution",
    description:
      "Only one distributor per PIN code, offering an exclusive opportunity to build your business network in your designated area.",
  },
  {
    icon: Users,
    title: "Automatic Customer & Merchant Mapping",
    description:
      "Customers and merchants joining Cashlo from your designated PIN code are automatically mapped to your distributor network.",
  },
  {
    icon: LayoutGrid,
    title: "Multiple Income Sources",
    description:
      "Earn commissions from eligible transactions across Recharge, Bill Payments, Travel, Financial Services, Loans and other Cashlo services.",
  },
  {
    icon: Network,
    title: "Growing Business Network",
    description:
      "Expand your network by connecting more customers and merchants and increase your earning opportunities.",
  },
  {
    icon: Gift,
    title: "Additional Referral Income",
    description:
      "Earn additional rewards through Cashlo's Refer & Earn program, subject to applicable terms and conditions.",
  },
  {
    icon: Repeat,
    title: "Long-Term Business Opportunity",
    description:
      "Build a growing digital business network with opportunities to generate recurring commission income through ongoing transactions.",
  },
];

export default function DistributorAbout() {
  const scope = useScrollReveal();

  return (
    <section ref={scope} className="bg-surface py-20 sm:py-24">
      <Container className="mx-auto max-w-5xl">
        <div data-reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Benefits</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why Become a Cashlo Distributor?
          </h2>
        </div>

        <div data-reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <div key={b.title} className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
                  <b.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-sm text-ink/25">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-4 font-semibold text-ink">{b.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{b.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
