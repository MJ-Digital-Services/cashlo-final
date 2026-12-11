"use client";

import { Download } from "lucide-react";
import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CASHLO_PLAY_STORE_URL } from "@/lib/appLinks";

export default function CustomerFinalCta() {
  const scope = useScrollReveal();

  return (
    <section ref={scope} className="bg-brand py-16 sm:py-20">
      <Container className="mx-auto max-w-2xl text-center">
        <div data-reveal>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Join Cashlo Today!</h2>
          <p className="mt-4 text-white/80">
            Recharge, pay bills, book travel and earn rewards — all from one app.
          </p>
          <a
            href={CASHLO_PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand shadow-sm transition-transform hover:scale-[1.03]"
          >
            <Download className="h-4 w-4" />
            Get it on Google Play
          </a>
          <p className="mt-6 text-sm font-semibold text-white">Cashlo – Payment bhi, Kamai bhi!</p>
        </div>
      </Container>
    </section>
  );
}
