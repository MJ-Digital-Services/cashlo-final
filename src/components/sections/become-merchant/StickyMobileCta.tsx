'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { EASE } from './shared/tokens';
import { CASHLO_PLAY_STORE_URL } from '@/lib/appLinks';

export default function StickyMobileCta() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{ y: visible ? 0 : 120, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/60 bg-white/85 px-4 py-3 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-[#0B1020]/90"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <a
        href={CASHLO_PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3F5EF7] text-[15px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5EF7] focus-visible:ring-offset-2"
      >
        <Download className="h-4 w-4" aria-hidden />
        Become a merchant — get the app
      </a>
    </motion.div>
  );
}