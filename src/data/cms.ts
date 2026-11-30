import type { CmsHomepageConfig } from '@/lib/types';

export const SEED_CMS: CmsHomepageConfig = {
  announcementBar: {
    enabled: true,
    text: {
      id: 'Arsip Musim Gugur/Dingin 2026 kini tersedia. Gratis pengiriman berasuransi di atas Rp 4.500.000.',
      en: 'Autumn/Winter 2026 Archive now open. Complimentary insured shipping above $290.',
    },
    href: '/collections',
  },
  hero: {
    seasonLabel: {
      id: 'ARSIP AW26 · JAKARTA',
      en: 'AW26 ARCHIVE · JAKARTA',
    },
    headline: {
      id: 'Arsitektur Kain Nusantara',
      en: 'Architectural Craft in Still Form',
    },
    subheadline: {
      id: 'Tailoring kontemporer berakar pada tenun lurik ATBM Klaten, sutra alam Garut, dan pewarnaan kulit kayu soga.',
      en: 'Contemporary tailoring rooted in hand-loomed Klaten lurik, Garut raw silk, and natural soga bark dye.',
    },
    ctaLabel: {
      id: 'Lihat Koleksi Musim Ini',
      en: 'View Autumn/Winter Collection',
    },
    ctaHref: '/collections',
    desktopImageSrc: '/images/hero/hero-aw26-desktop.webp',
    mobileImageSrc: '/images/hero/hero-aw26-mobile.webp',
  },
  provenanceAct: {
    title: {
      id: 'Dari Helai Benang Menuju Siluet Tegas',
      en: 'From Hand-Spun Thread to Measured Form',
    },
    body: {
      id: 'Setiap gulungan lurik ATBM ditenun perlahan di Klaten dengan ketegangan tangan penenun, dipadukan sutra alam Garut tanpa pemutih kimia dan kulit sapi samak nabati Jawa Timur yang menua bersama pemakainya.',
      en: 'Each bolt of ATBM lurik is woven slowly by hand in Klaten, paired with unbleached Garut wild silk and East Javanese vegetable-tanned calfskin finished to age quietly with wear.',
    },
    materialCaption: {
      id: 'Makro Tenun Lurik ATBM · Pewarna Soga Alami · Katun Organik 340 gsm',
      en: 'ATBM Lurik Macro · Natural Soga Extract · 340 gsm Organic Cotton',
    },
    imageSrc: '/images/editorial/provenance-lurik-macro.webp',
  },
  collectionAct: {
    title: {
      id: 'Lima Siluet Inti Musim Ini',
      en: 'Five Anchor Silhouettes',
    },
    body: {
      id: 'Karya terpilih yang merangkum proporsi bahu, lipitan celana, dan tata lapis kain Atelier Jakarta.',
      en: 'Selected pieces defining the shoulder architecture, trouser drape, and material dialogue of our Jakarta atelier.',
    },
  },
  silhouetteAct: {
    title: {
      id: 'Siluet dalam Ruang Arsitektural',
      en: 'Silhouettes in Architectural Space',
    },
    plateIds: ['look-01', 'look-02'],
  },
  atelierClose: {
    title: {
      id: 'Dibangun untuk Masa Pakai Panjang',
      en: 'Constructed for Quiet Longevity',
    },
    body: {
      id: 'Temukan catatan asal serat, ukuran terperinci tiap potongan, serta panduan perawatan kain alami di ruang arsip kami.',
      en: 'Review fiber provenance notes, exact garment measurements, and long-term care guidance across the seasonal archive.',
    },
    ctaLabel: {
      id: 'Lihat Koleksi Musim Ini',
      en: 'View Autumn/Winter Collection',
    },
    ctaHref: '/collections',
    imageSrc: '/images/editorial/atelier-close.webp',
  },
};
