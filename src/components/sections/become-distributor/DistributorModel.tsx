"use client";

import {
  Smartphone,
  Zap,
  Plane,
  Landmark,
  HandCoins,
  LayoutGrid,
  Gift,
  MapPin,
  Users,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// Copy from the client's distributor-page brief (2026-12-11).
const model: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: MapPin,
    title: "One distributor per PIN code",
    desc: "Cashlo follows an exclusive PIN code-based distribution model — only one distributor is appointed for each PIN code.",
  },
  {
    icon: Users,
    title: "Your area is mapped to you",
    desc: "Every customer and merchant joining Cashlo from your designated PIN code is automatically mapped to you.",
  },
  {
    icon: TrendingUp,
    title: "Your earnings grow with your network",
    desc: "As your customer and merchant network grows, your business opportunities and earning potential grow too.",
  },
];

const services: { icon: LucideIcon; label: string }[] = [
  { icon: Smartphone, label: "Mobile & DTH Recharge" },
  { icon: Zap, label: "Electricity & Utility Bill Payments" },
  { icon: Plane, label: "Flight, Bus & Hotel Bookings" },
  { icon: Landmark, label: "Financial Services" },
  { icon: HandCoins, label: "Loan Services" },
  { icon: LayoutGrid, label: "Other Cashlo Services" },
  { icon: Gift, label: "Refer & Earn Program" },
];

export default function DistributorModel() {
  const scope = useScrollReveal();

  return (
    <section ref={scope} className="bg-surface py-20 sm:py-24">
      <Container className="mx-auto max-w-5xl">
        <div data-reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">The Distributor Model</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How Does the Cashlo Distributor Model Work?
          </h2>
        </div>

        <div data-reveal className="mt-12 grid gap-5 sm:grid-cols-3">
          {model.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold text-ink">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{desc}</p>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-14 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <p className="text-center font-semibold text-ink">
            Earn commissions from eligible transactions by the customers and merchants mapped under your PIN code —
            across multiple services:
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm font-medium text-ink"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
