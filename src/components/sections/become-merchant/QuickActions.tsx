'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Download, Handshake, Headset, Mail, QrCode, Star } from 'lucide-react';
import { CASHLO_PLAY_STORE_URL } from '@/lib/appLinks';
import { GlassCard } from './shared/GlassCard';
import { StaggerGroup, StaggerItem } from './shared/motion';

const linkButtonClass =
  'mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5EF7] focus-visible:ring-offset-2';

export default function QuickActions() {
  return (
    <section className="relative px-5 pb-16 sm:px-8 bg-surface" aria-label="Quick actions">
      <StaggerGroup className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        <StaggerItem>
          <GlassCard className="group h-full p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3F5EF7]/10 text-[#3F5EF7] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
              <Headset className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1020] dark:text-white">
              Questions before you start?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Write to our team about services, commission or paperwork and we will help you get
              set up.
            </p>
            <a href="mailto:support@cashlo.app" className={linkButtonClass + ' bg-[#3F5EF7] text-white'}>
              <Mail className="h-4 w-4" aria-hidden />
              Email support
            </a>
          </GlassCard>
        </StaggerItem>

        <StaggerItem>
          <GlassCard className="group h-full p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#12B76A]/12 text-[#0E9F5E] transition-transform duration-300 group-hover:rotate-[8deg] group-hover:scale-110">
              <Handshake className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1020] dark:text-white">
              Your local distributor
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Merchants joining from a PIN code are mapped to that area&apos;s Cashlo distributor.
              Want to own a PIN code yourself?
            </p>
            <Link
              href="/become-distributor"
              className={
                linkButtonClass +
                ' border border-slate-200 bg-white text-[#0B1020] dark:border-white/15 dark:bg-white/[0.06] dark:text-white'
              }
            >
              Become a distributor
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </GlassCard>
        </StaggerItem>

        <StaggerItem>
          <GlassCard className="group h-full p-7">
            <div id="download-app" className="scroll-mt-28">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3F5EF7]/10 text-[#3F5EF7] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                <Download className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1020] dark:text-white">
                Download the Cashlo app
              </h3>
              <div className="mt-4 flex items-center gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 dark:border-white/10">
                  <QrCode className="h-16 w-16 text-[#0B1020]" strokeWidth={1.2} aria-hidden />
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  <p className="flex items-center gap-1 font-semibold text-[#0B1020] dark:text-white">
                    4.6
                    <Star className="h-3.5 w-3.5 fill-[#F5A623] text-[#F5A623]" aria-hidden />
                  </p>
                  <p className="text-xs">Scan to install on Android</p>
                </div>
              </div>
              <a
                href={CASHLO_PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B1020] text-[15px] font-semibold text-white dark:bg-white dark:text-[#0B1020] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5EF7] focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden />
                Get it on Google Play
              </a>
            </div>
          </GlassCard>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}