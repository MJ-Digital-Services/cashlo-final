"use client";

import { Download, UserPlus, Wallet, Gift } from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { icon: Download, title: "Download the app", desc: "Get the Cashlo app from Google Play." },
  { icon: UserPlus, title: "Create your account", desc: "Sign up inside the app — it's free to join." },
  { icon: Wallet, title: "Start paying", desc: "Recharge, pay bills and book travel right away." },
];

export default function CustomerHowToStart() {
  const scope = useScrollReveal();

  return (
    <section ref={scope} className="bg-[#f9fafb] py-20 sm:py-24">
      <Container className="mx-auto max-w-5xl">
        <div data-reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Getting Started</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Start in Three Simple Steps</h2>
        </div>

        <ol data-reveal className="mt-12 grid gap-5 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-sm text-ink/25">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-4 font-semibold text-ink">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{desc}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-2xl border border-border bg-card p-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <Gift className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-ink">Refer &amp; Earn</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
              Invite friends and family to Cashlo and earn rewards through the Refer &amp; Earn program, subject
              to applicable terms and conditions.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
