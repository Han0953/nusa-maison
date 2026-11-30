import type { LookbookPlate } from '@/lib/types';

export const SEED_LOOKBOOKS: LookbookPlate[] = [
  {
    id: 'look-01',
    slug: 'look-01-beskap',
    chapterCode: 'LOOK 01',
    title: {
      id: 'Siluet Beskap Soga & Lipit Lebar',
      en: 'Soga Beskap & Wide Pleated Silhouette',
    },
    caption: {
      id: 'Mantel Beskap Soga tenun ATBM dipadukan dengan Celana Lipit Lebar arang serta Tas Tote Kulit Nabati di selasar travertin.',
      en: 'Handwoven ATBM Soga Beskap Coat layered over double-pleated obsidian trousers and carried with the vegetable-tanned tote.',
    },
    imageSrc: '/images/lookbook/lookbook-01-beskap.webp',
    imageAlt: {
      id: 'Model berjalan di koridor batu mengenakan Mantel Beskap Soga, celana hitam lebar, dan tas tote kulit',
      en: 'Model walking through travertine colonnade wearing Soga Beskap Coat, wide obsidian trousers, and leather tote',
    },
    width: 1280,
    height: 1600,
    pins: [
      { productId: 'prod-soga-beskap', xPercent: 50, yPercent: 42 },
      { productId: 'prod-pleated-trouser', xPercent: 54, yPercent: 74 },
      { productId: 'prod-atelier-tote', xPercent: 39, yPercent: 76 },
    ],
  },
  {
    id: 'look-02',
    slug: 'look-02-jelaga',
    chapterCode: 'LOOK 02',
    title: {
      id: 'Lapisan Sutra Jelaga & Lurik Klaten',
      en: 'Jelaga Silk & Klaten Lurik Layering',
    },
    caption: {
      id: 'Kontras tekstur matte sutra alam Garut di atas garis vertikal tenun lurik ATBM di ambang pintu kayu jati.',
      en: 'Matte Garut wild silk draped over vertical hand-loomed ATBM lurik stripes beside the weathered teak atelier portal.',
    },
    imageSrc: '/images/lookbook/lookbook-02-jelaga.webp',
    imageAlt: {
      id: 'Model berdiri di depan pintu kayu jati mengenakan Mantel Sutra Jelaga di atas Kemeja Luar Lurik Klaten',
      en: 'Model standing beside tall teak door wearing Jelaga Raw Silk Coat over Klaten Lurik Overshirt',
    },
    width: 1280,
    height: 1600,
    pins: [
      { productId: 'prod-jelaga-coat', xPercent: 61, yPercent: 52 },
      { productId: 'prod-lurik-overshirt', xPercent: 51, yPercent: 47 },
      { productId: 'prod-tenun-trouser', xPercent: 48, yPercent: 74 },
    ],
  },
  {
    id: 'look-03',
    slug: 'look-03-kapur',
    chapterCode: 'LOOK 03',
    title: {
      id: 'Monokrom Kapur di Halaman Tengah',
      en: 'Archival Ecru Courtyard Study',
    },
    caption: {
      id: 'Jaket Tailoring Kapur setengah kanvas berlapis Tunik Sutra Alam dan Celana Lurus Tenun tanpa pemutih kimia.',
      en: 'Half-canvas Kapur Tailored Jacket layered over the unbleached Sutra Alam tunic and dense woven column trousers.',
    },
    imageSrc: '/images/lookbook/lookbook-03-kapur.webp',
    imageAlt: {
      id: 'Model di halaman batu kapur mengenakan setelan serba gading Jaket Tailoring Kapur, Tunik Sutra Alam, dan Celana Lurus Tenun',
      en: 'Model in limestone courtyard wearing tonal ecru Kapur Tailored Jacket, Sutra Tunic, and Tenun Column Trousers',
    },
    width: 1280,
    height: 1600,
    pins: [
      { productId: 'prod-kapur-jacket', xPercent: 49, yPercent: 44 },
      { productId: 'prod-sutra-tunic', xPercent: 52, yPercent: 62 },
      { productId: 'prod-tenun-trouser', xPercent: 50, yPercent: 78 },
    ],
  },
  {
    id: 'look-04',
    slug: 'look-04-tarum',
    chapterCode: 'LOOK 04',
    title: {
      id: 'Nila Tarum & Proporsi Klasik',
      en: 'Natural Tarum Indigo & Wide Volume',
    },
    caption: {
      id: 'Kemeja Poplin Tarum kerah tegak masuk rapi ke dalam Celana Lipit Lebar, diimbangi Tas Tote Kulit Nabati.',
      en: 'Tarum Indigo Poplin Shirt tucked cleanly into double-pleated wide trousers, balanced by the chestnut atelier tote.',
    },
    imageSrc: '/images/lookbook/lookbook-04-tarum.webp',
    imageAlt: {
      id: 'Model mengenakan Kemeja Poplin Tarum biru tua, Celana Lipit Lebar hitam, dan Tas Tote Kulit Nabati',
      en: 'Model wearing Tarum Indigo Poplin Shirt, black pleated wide trousers, and chestnut leather tote',
    },
    width: 1280,
    height: 1600,
    pins: [
      { productId: 'prod-tarum-shirt', xPercent: 52, yPercent: 41 },
      { productId: 'prod-pleated-trouser', xPercent: 55, yPercent: 72 },
      { productId: 'prod-atelier-tote', xPercent: 43, yPercent: 52 },
    ],
  },
  {
    id: 'look-05',
    slug: 'look-05-atelier',
    chapterCode: 'LOOK 05',
    title: {
      id: 'Dialog Kapur & Jelaga di Atelier',
      en: 'Kapur & Jelaga Atelier Dialogue',
    },
    caption: {
      id: 'Dua kutub palet Arsip AW26: sutra mentah gading berdampingan dengan mantel sutra jelaga dan tenun lurik.',
      en: 'Two tonal poles of the AW26 Archive: unbleached ecru tailoring paired beside matte obsidian raw silk and lurik.',
    },
    imageSrc: '/images/lookbook/lookbook-05-atelier.webp',
    imageAlt: {
      id: 'Dua model berhadapan dalam balutan koleksi gading Kapur dan gelap Jelaga di teras beton atelier',
      en: 'Two models facing each other in tonal Kapur ecru and Jelaga obsidian ensembles at the atelier terrace',
    },
    width: 1280,
    height: 1600,
    pins: [
      { productId: 'prod-kapur-jacket', xPercent: 34, yPercent: 46 },
      { productId: 'prod-sutra-tunic', xPercent: 37, yPercent: 54 },
      { productId: 'prod-jelaga-coat', xPercent: 65, yPercent: 50 },
      { productId: 'prod-atelier-tote', xPercent: 73, yPercent: 76 },
    ],
  },
];
