"use client";

import { ArrowRight, Download, Smartphone, Zap, Plane, Landmark, HandCoins, Gift } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CASHLO_PLAY_STORE_URL } from "@/lib/appLinks";

// Services a customer can use — the same list as the client's distributor
// brief (2026-12-11); no claims beyond it.
const tiles = [
  { icon: Smartphone, label: "Mobile & DTH Recharge" },
  { icon: Zap, label: "Electricity & Bill Payments" },
  { icon: Plane, label: "Flight, Bus & Hotel" },
  { icon: Landmark, label: "Financial Services" },
  { icon: HandCoins, label: "Loan Services" },
  { icon: Gift, label: "Refer & Earn" },
];

export default function CustomerHero() {
  const scope = useScrollReveal();

  return (
    <section
      ref={scope}
      className="relative flex min-h-[calc(100dvh-80px)] items-center overflow-hidden bg-bg pb-16 pt-20"
    >
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 w-full text-[#f9fafb]"
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0,120 C240,180 480,60 720,90 C960,120 1200,200 1440,140 L1440,200 L0,200 Z" />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p data-reveal className="text-sm font-semibold uppercase tracking-wider text-brand">
            Become a Cashlo Customer
          </p>
          <h1 data-reveal className="mt-4 max-w-2xl text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Recharge, Pay Bills &amp; Book Travel — <span className="text-brand">All in One App</span>
          </h1>
          <p data-reveal className="mt-6 max-w-xl text-xl text-ink/60">
            Download the Cashlo app for mobile and DTH recharges, electricity and utility bill payments, travel
            bookings, financial services and more — and earn rewards by referring friends.
          </p>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
            {/* Customers sign up inside the app — straight to the Play Store. */}
            <a
              href={CASHLO_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-5 w-5" />
              Get the Cashlo App
            </a>
            <a
              href="#what-you-can-do"
              className="inline-flex items-center gap-2 rounded-lg border border-brand px-7 py-3.5 text-base font-semibold text-brand transition-colors hover:bg-brand/5"
            >
              What You Can Do
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
          <p data-reveal className="mt-4 text-sm text-ink/45">Free to join · Available on Google Play</p>
        </div>

        <div data-reveal className="mx-auto w-full max-w-md">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_20px_60px_-25px_rgba(16,24,40,0.25)]">
            <p className="text-sm font-semibold text-ink">One app for your everyday payments</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {tiles.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-ink">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
