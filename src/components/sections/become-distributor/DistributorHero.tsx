"use client";

import Image from "next/image";
import { MapPin, Users, Percent, ArrowRight, TrendingUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { DEFAULT_REGISTRATION_FEE, formatRupees } from "@/lib/api/distributor";

const perks = [
  {
    icon: MapPin,
    title: "Exclusive PIN Code",
    desc: "Only one distributor is appointed per PIN code.",
  },
  {
    icon: Users,
    title: "Automatic Mapping",
    desc: "Customers and merchants from your PIN code are mapped to you.",
  },
  {
    icon: Percent,
    title: "Multiple Income Sources",
    desc: "Earn on recharge, bills, travel, loans and more.",
  },
];

export default function DistributorHero() {
  const scope = useScrollReveal();

  return (
    <section
      ref={scope}
      // Starts at the very top of the page, behind the fixed 80px navbar:
      // pt-20 left the eyebrow flush against it. pt-32 clears it with room.
      className="relative flex min-h-dvh items-center overflow-hidden bg-bg pb-16 pt-32 short:pt-28"
    >
      {/* Soft background blob — large rounded shape behind the illustration */}
      <svg
        className="pointer-events-none absolute z-0 h-[500px] w-[720px] text-brand/[0.07]
        right-[-200px] top-45
        min-[320px]:top-250
        min-[375px]:top-230
        min-[425px]:top-220 min-[425px]:h-[600px]
        min-[1440px]:right-[-20px]
        min-[2560px]:right-140
        sm:top-1/2 sm:h-[720px] sm:-translate-y-1/2"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M420,120 C500,170 540,270 520,360 C500,450 420,520 320,530 C220,540 120,490 90,400 C60,310 100,200 190,140 C280,80 340,70 420,120 Z"
        />
      </svg>

      {/* Soft wave hugging the bottom of the section */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 w-full text-surface"
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,120 C240,180 480,60 720,90 C960,120 1200,200 1440,140 L1440,200 L0,200 Z"
        />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 sm:grid-cols-2 sm:gap-16">
        <div>
          <p
            data-reveal
            className="text-sm font-semibold uppercase tracking-wider text-brand"
          >
            Become a Cashlo Distributor
          </p>
          <h1
            data-reveal
            className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl xl:text-6xl xl:short:text-5xl"
          >
            One PIN Code. One Distributor.{" "}
            <span className="text-brand">Unlimited Business Opportunities!</span>
          </h1>
          <p data-reveal className="mt-6 max-w-xl text-xl text-ink/60 short:mt-5 short:text-lg">
            Become an authorized Cashlo Distributor and build your own digital
            business network in your designated PIN code.
          </p>

          {/* CTA buttons */}
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-4 short:mt-8">
            <a
              href="/become-distributor/choose"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Become a Distributor — {formatRupees(DEFAULT_REGISTRATION_FEE.totalAmount)}
              <ArrowRight className="h-5 w-5" />
            </a>
            {/* "Talk to Our Team" (a callback form) was removed with the
                merchant lead form (client, 2026-12-11); jumps to earnings. */}
            <a
              href="#earnings"
              className="inline-flex items-center gap-2 rounded-lg border border-brand px-7 py-3.5 text-base font-semibold text-brand transition-colors hover:bg-brand/5"
            >
              See Earning Potential
              <TrendingUp className="h-5 w-5" />
            </a>
          </div>

          {/* Perk cards */}
          <ul
            data-reveal
            className="mt-10 grid grid-cols-1 gap-3 lg:grid-cols-3"
          >
            {perks.map(({ icon: Icon, title, desc }) => (
              <li
                key={title}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 lg:block"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10">
                  <Icon className="h-4.5 w-4.5 text-brand" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink lg:mt-3">{title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/55">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-3xl xl:max-w-4xl">
          <Image
            src="/images/become-distributor/become-distributor-hero.png"
            alt="Cashlo distributor helping merchants join the Cashlo network"
            width={1536}
            height={1024}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}