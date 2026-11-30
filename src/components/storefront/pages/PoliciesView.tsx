'use client';

import { motion, useReducedMotion } from 'motion/react';
import { dispatchLenisScrollTo } from '@/components/ui/LenisProvider';
import { DURATIONS, EASE_OUT_EDITORIAL } from '@/lib/motion';
import { usePreferences } from '@/providers/AppProviders';

export function PoliciesView() {
  const { locale, t } = usePreferences();
  const reducedMotion = Boolean(useReducedMotion());

  const sections = [
    {
      id: 'pengiriman',
      title: locale === 'en' ? 'Insured Shipping' : 'Pengiriman Berasuransi',
      body:
        locale === 'en'
          ? 'Orders placed within the seasonal archive ship inside unbleached cotton dust bags and recycled archival cartons. Standard insured courier takes 2 to 4 business days across Indonesia (complimentary above Rp 4.500.000 / $290). Express white-glove delivery is available for priority same-day dispatch within Jakarta.'
          : 'Setiap pesanan dikemas dalam kantong pelindung katun mentah dan kotak arsip daur ulang. Kurir standar berasuransi memakan waktu 2 sampai 4 hari kerja (gratis di atas Rp 4.500.000 / $290). Layanan Ekspres White-Glove tersedia untuk pengantaran prioritas di hari yang sama untuk area Jabodetabek.',
    },
    {
      id: 'retur',
      title: locale === 'en' ? 'Returns & Size Exchanges' : 'Retur & Penukaran Ukuran',
      body:
        locale === 'en'
          ? 'Unworn garments with original woven atelier tags attached may be exchanged for an alternate size or returned within 14 days of delivery. Please inspect measurements inside Garment Measurements on each product page prior to ordering.'
          : 'Busana yang belum pernah dipakai dengan label tenun atelier masih terpasang dapat ditukar ukurannya atau dikembalikan dalam 14 hari sejak barang diterima. Periksa tabel Panduan Ukuran pada tiap halaman produk sebelum memesan.',
    },
    {
      id: 'privasi',
      title: locale === 'en' ? 'Data Privacy (Phase 1 Demo Scope)' : 'Privasi Data (Cakupan Demo Fase 1)',
      body:
        locale === 'en'
          ? 'In this Phase 1 demonstration deployment on Vercel, checkout entries, shopping bag contents, and CMS edits remain strictly inside your own browser localStorage and are never transmitted to an external database.'
          : 'Pada rilis demo Fase 1 di Vercel ini, data formulir checkout, isi tas belanja, serta suntingan CMS hanya tersimpan di localStorage peramban Anda sendiri dan tidak dikirim ke database eksternal.',
    },
    {
      id: 'syarat',
      title: locale === 'en' ? 'Terms of Template Use' : 'Syarat & Ketentuan Demo',
      body:
        locale === 'en'
          ? 'Simulated checkout orders generate local receipt reference numbers for preview purposes only; no card, QRIS, or bank charge occurs in Phase 1.'
          : 'Pesanan simulasi pada halaman checkout hanya menerbitkan tanda terima referensi lokal untuk keperluan evaluasi template; tidak ada penagihan kartu, QRIS, maupun transfer bank nyata pada Fase 1.',
    },
  ];

  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-10 py-12 lg:py-20 flex flex-col gap-12">
      <motion.header
        initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
        className="border-b border-line pb-8 flex flex-col gap-3"
      >
        <p className="t-eyebrow text-accent">NUSA MAISON</p>
        <h1 className="t-display text-ink">{t('navPolicies')}</h1>
      </motion.header>

      <motion.nav
        initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.page, delay: reducedMotion ? 0 : 0.1, ease: EASE_OUT_EDITORIAL }}
        aria-label="Daftar Kebijakan"
        className="flex flex-wrap gap-3 border-b border-line pb-6"
      >
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={(e) => {
              e.preventDefault();
              dispatchLenisScrollTo({ target: `#${sec.id}`, offset: -96 });
            }}
            className="nm-interactive-chip min-h-10 px-3.5 py-2 border border-control rounded-[2px] text-xs font-medium text-ink hover:bg-surface inline-flex items-center"
          >
            {sec.title}
          </a>
        ))}
      </motion.nav>

      <div className="flex flex-col gap-12">
        {sections.map((sec, idx) => (
          <motion.section
            key={sec.id}
            id={sec.id}
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: DURATIONS.reveal, delay: reducedMotion ? 0 : idx * 0.06, ease: EASE_OUT_EDITORIAL }}
            className="scroll-mt-24 flex flex-col gap-3 border-b border-line pb-10"
          >
            <span className="t-index text-base text-accent">0{idx + 1}</span>
            <h2 className="t-title text-ink">{sec.title}</h2>
            <p className="t-body text-ink-muted">{sec.body}</p>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
