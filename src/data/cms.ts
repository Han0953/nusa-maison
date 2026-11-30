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
      id: 'Tailoring kontemporer berakar pada tenun lurik ATBM Klaten, sutra alam Garut, dan pewarnaan kulit kayu soga yang dirakit untuk keseharian tropis.',
      en: 'Contemporary tailoring rooted in hand-loomed Klaten lurik, Garut raw silk, and natural soga bark dye constructed for humid urban life.',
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
      id: 'Setiap koleksi dimulai jauh sebelum meja pola. Kain kami datang dari alat tenun kayu bukan mesin di Klaten, bak rebusan kulit kayu soga, kebun sutra liar Garut, serta penyamakan kulit nabati di Jawa Timur. Kecepatan kerja tangan menentukan sifat bahan yang kami bawa ke ruang jahit.',
      en: 'Every seasonal garment begins well before the cutting table. Our fabrics originate on non-mechanized Klaten looms, shaded soga bark dye vats, small Garut silk farms, and botanical tanneries in East Java. Each regional pace shapes how the finished silhouette sits.',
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
      id: 'Lima busana utama yang menandai proporsi bahu beskap, kelonggaran lipit celana, dan dialog tekstur koleksi AW26 Jakarta.',
      en: 'Five anchor garments defining our beskap shoulder line, double trouser pleats, and seasonal texture pairing in Jakarta.',
    },
  },
  silhouetteAct: {
    title: {
      id: 'Siluet dalam Ruang Arsitektural',
      en: 'Silhouettes in Architectural Space',
    },
    plateIds: ['look-01', 'look-02', 'look-03'],
  },
  atelierClose: {
    title: {
      id: 'Dibangun untuk Masa Pakai Panjang',
      en: 'Constructed for Quiet Longevity',
    },
    body: {
      id: 'Pewarna nabati serta serat katun atau sutra tanpa pemutih melembut perlahan mengikuti gerak pemakainya. Di ruang pas Jakarta, kami menyimpan arsip ukuran pola, cadangan kain perca untuk tambalan, serta kancing tanduk pengganti agar tiap potong pakaian tetap terawat lintas musim.',
      en: 'Botanical bark dyes and unbleached cotton or silk fibers settle gradually around daily movement. Our Jakarta fitting room keeps pattern records, archival mending bolts, and spare buffalo horn buttons so garments remain wearable across seasons.',
    },
    ctaLabel: {
      id: 'Lihat Koleksi Musim Ini',
      en: 'View Autumn/Winter Collection',
    },
    ctaHref: '/collections',
    imageSrc: '/images/editorial/atelier-close.webp',
  },
};
