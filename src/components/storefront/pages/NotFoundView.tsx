'use client';

import { motion, useReducedMotion } from 'motion/react';
import { AppLink } from '@/components/adapters/AppLink';
import { pageEnterVariants } from '@/lib/motion';

export function NotFoundView() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.main
      variants={pageEnterVariants(reducedMotion)}
      initial="initial"
      animate="animate"
      className="min-h-[70dvh] mx-auto max-w-[760px] px-4 sm:px-6 py-20 flex flex-col items-start justify-center gap-5"
    >
      <p className="t-eyebrow text-accent">404 · NUSA MAISON</p>
      <h1 className="t-display text-ink">Halaman Tidak Ditemukan</h1>
      <p className="t-lead text-ink-muted">
        Tautan yang Anda buka tidak tersedia atau telah dipindahkan dari arsip musim ini.
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        <AppLink
          href="/"
          className="nm-btn-primary inline-flex items-center justify-center min-h-11 px-6 py-3 bg-ink text-canvas border border-ink rounded-[2px] text-sm font-medium transition-[color,border-color,transform] duration-300 active:scale-[0.97]"
        >
          <span className="relative z-10">Kembali ke Beranda</span>
        </AppLink>
        <AppLink
          href="/collections"
          className="nm-btn-secondary inline-flex items-center justify-center min-h-11 px-6 py-3 border border-control rounded-[2px] text-sm font-medium text-ink transition-colors duration-300 active:scale-[0.97]"
        >
          <span className="relative z-10">Lihat Koleksi Musim Ini</span>
        </AppLink>
      </div>
    </motion.main>
  );
}
