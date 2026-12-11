"use client";

import { Smartphone, Zap, Plane, Landmark, HandCoins, LayoutGrid, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Smartphone, title: "Mobile & DTH Recharge", desc: "Recharge your prepaid mobile and DTH connection in a few taps." },
  { icon: Zap, title: "Electricity & Utility Bills", desc: "Pay electricity and other utility bills from your phone." },
  { icon: Plane, title: "Flight, Bus & Hotel Bookings", desc: "Book your travel and stays from the same app." },
  { icon: Landmark, title: "Financial Services", desc: "Access Cashlo's financial services when you need them." },
  { icon: HandCoins, title: "Loan Services", desc: "Explore eligible loan services through Cashlo." },
  { icon: LayoutGrid, title: "Other Cashlo Services", desc: "More everyday services, all in one place." },
];

export default function CustomerServices() {
  const scope = useScrollReveal();

  return (
    <section id="what-you-can-do" ref={scope} className="scroll-mt-24 bg-surface py-20 sm:py-24">
      <Container className="mx-auto max-w-5xl">
        <div data-reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">What You Can Do</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Everyday Payments, One App
          </h2>
        </div>

        <div data-reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold text-ink">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
