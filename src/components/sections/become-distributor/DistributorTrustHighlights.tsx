"use client";

import { Lock, Users, TrendingUp, Gift, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const highlights = [
  { icon: Lock, label: "One Distributor per PIN Code" },
  { icon: Users, label: "Automatic Customer & Merchant Mapping" },
  { icon: TrendingUp, label: "Commission on Every Eligible Transaction" },
  { icon: Gift, label: "Refer & Earn Rewards" },
  { icon: ShieldCheck, label: "One-time Registration, Paid by UPI" },
];

export default function DistributorTrustHighlights() {
  const scope = useScrollReveal();

  return (
    <section ref={scope} className="border-b border-border bg-[#f9fafb] py-10">
      <Container>
        <div data-reveal className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col items-center text-center">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
                <h.icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-xs font-medium text-ink/70">{h.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}