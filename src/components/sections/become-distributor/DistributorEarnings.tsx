"use client";

import { Users, Store, HandCoins, Gift, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// Illustrative earnings example — figures and disclaimer are the client's
// own, approved for publication (2026-12-11). Keep the disclaimer next to the
// numbers; don't present these as guaranteed earnings anywhere else.
const sources: {
  icon: LucideIcon;
  title: string;
  scenario: string;
  math: string[];
  result: string;
}[] = [
  {
    icon: Users,
    title: "Earnings from customer transactions",
    scenario:
      "500 customers make an average of 4–5 transactions a month across recharge, bill payments, travel bookings and other services. Assuming an average commission of ₹10 per customer:",
    math: ["500 customers × ₹10"],
    result: "₹5,000 / month",
  },
  {
    icon: Store,
    title: "Earnings from merchant transactions",
    scenario:
      "100 merchants make an average of 10–15 transactions a day through Cashlo. Assuming an average commission of ₹10 per merchant per day:",
    math: ["100 merchants × ₹10 = ₹1,000 / day", "₹1,000 × 30 days"],
    result: "₹30,000 / month",
  },
  {
    icon: HandCoins,
    title: "Earnings from loan services",
    scenario:
      "Your mapped customers and merchants can also generate additional commission through eligible loan services.",
    math: ["Estimated monthly commission"],
    result: "₹10,000–₹15,000 / month",
  },
  {
    icon: Gift,
    title: "Additional earnings through Refer & Earn",
    scenario: "If you complete 100 eligible referrals in a month and earn ₹50 per successful referral:",
    math: ["100 referrals × ₹50"],
    result: "₹5,000 / month",
  },
];

const summary: [string, string][] = [
  ["Customer transactions", "₹5,000"],
  ["Merchant transactions", "₹30,000"],
  ["Loan services", "₹10,000–₹15,000"],
  ["Refer & Earn", "₹5,000"],
];

export default function DistributorEarnings() {
  const scope = useScrollReveal();

  return (
    <section id="earnings" ref={scope} className="scroll-mt-24 bg-[#f9fafb] py-20 sm:py-24">
      <Container className="mx-auto max-w-5xl">
        <div data-reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Earning Potential</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Understand Your Potential Monthly Earnings
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink/60">
            An example: suppose your designated PIN code has{" "}
            <span className="font-semibold text-ink">500 active customers</span> and{" "}
            <span className="font-semibold text-ink">100 active merchants</span>. Here is how your estimated
            monthly earnings could look.
          </p>
        </div>

        <ol data-reveal className="mt-12 grid gap-5 sm:grid-cols-2">
          {sources.map(({ icon: Icon, title, scenario, math, result }, i) => (
            <li key={title} className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-semibold text-ink">
                  <span className="text-ink/40">{i + 1}. </span>
                  {title}
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{scenario}</p>
              <div className="mt-auto pt-4">
                <div className="rounded-xl bg-surface px-4 py-3">
                  {math.map((line) => (
                    <p key={line} className="font-mono text-[13px] text-ink/60">
                      {line}
                    </p>
                  ))}
                  <p className="mt-1 text-lg font-bold text-brand">= {result}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div data-reveal className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl border border-border bg-card">
          <p className="border-b border-border px-6 py-4 font-semibold text-ink">
            Estimated Monthly Earning Potential
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-ink/50">
                <th scope="col" className="px-4 py-2.5 text-left font-medium sm:px-6">
                  Income source
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-2.5 text-right font-medium sm:px-6">
                  Estimated monthly earnings
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.map(([source, amount]) => (
                <tr key={source} className="border-t border-border">
                  <td className="px-4 py-3 text-ink/70 sm:px-6">{source}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-ink sm:px-6">{amount}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-ink/80 bg-brand/5">
                <td className="px-4 py-3.5 font-semibold text-ink sm:px-6">Total</td>
                <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-base font-bold text-brand sm:px-6">
                  ₹50,000–₹55,000
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p data-reveal className="mx-auto mt-8 max-w-2xl text-center text-ink/70">
          Build a strong customer and merchant network and unlock the potential to earn an estimated{" "}
          <span className="font-semibold text-ink">₹50,000–₹55,000 per month!</span>
        </p>

        <p data-reveal className="mx-auto mt-6 max-w-3xl rounded-xl border border-border bg-card px-5 py-4 text-xs leading-relaxed text-ink/50">
          <span className="font-semibold text-ink/70">Disclaimer:</span> The above figures are illustrative
          examples and not guaranteed earnings. Actual commissions depend on active customers and merchants,
          transaction volumes, applicable commission structures, service availability, successful loan
          disbursements and eligible referrals. Actual earnings may vary.
        </p>
      </Container>
    </section>
  );
}
