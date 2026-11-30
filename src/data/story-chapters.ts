import type { LocalizedText } from '@/lib/types';

export interface ProvenanceStage {
  roman: 'I' | 'II' | 'III';
  code: LocalizedText;
  title: LocalizedText;
  spec: LocalizedText;
  body: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
}

export const PROVENANCE_STAGES: ProvenanceStage[] = [
  {
    roman: 'I',
    code: {
      id: 'HULU I · KLATEN, JAWA TENGAH',
      en: 'ORIGIN I · KLATEN, CENTRAL JAVA',
    },
    title: {
      id: 'Alat Tenun Bukan Mesin dan Ritme Lusi',
      en: 'Non-Mechanized Wooden Looms and Warp Tension',
    },
    spec: {
      id: 'KATUN ORGANIK 340 GSM · LEBAR KAIN 75 CM',
      en: '340 GSM ORGANIC COTTON · 75 CM LOOM WIDTH',
    },
    body: {
      id: 'Di bengkel tenun Klaten, benang lungsin katun dipasangkan satu per satu ke sisir bambu sebelum torak pakan dilemparkan dengan tangan. Tanpa motor listrik, setiap hentakan menyisakan celah mikro antarbenang yang menjaga sirkulasi udara di iklim tropis namun cukup rapat menahan struktur mantel.',
      en: 'Inside Klaten weaving workshops, cotton warp threads are hand-threaded through bamboo reeds before each weft shuttle is thrown manually. Without motorized beaters, every throw leaves small breathing intervals between threads while holding a firm 340 gsm outer structure.',
    },
    imageSrc: '/images/editorial/provenance-lurik-macro.webp',
    imageAlt: {
      id: 'Makro anyaman lurik ATBM pewarna soga di atas kayu jati mentah',
      en: 'Macro photograph of soga-dyed ATBM lurik weave on raw teak',
    },
  },
  {
    roman: 'II',
    code: {
      id: 'HULU II · GARUT & BAK CELUP SOGA',
      en: 'ORIGIN II · GARUT SILK & SOGA VATS',
    },
    title: {
      id: 'Sutra Alam Tanpa Pemutih dan Rebusan Kulit Kayu',
      en: 'Unbleached Wild Silk and Bark Dye Vats',
    },
    spec: {
      id: 'SERAT SERISIN MATTE · CELUP ULANG 12 KALI',
      en: 'MATTE SERICIN FIBER · 12-DIP BARK BATH',
    },
    body: {
      id: 'Kepompong sutra liar dari Garut dipintal tanpa proses pemutihan kimia sehingga seratnya tetap bertekstur tidak rata dan jatuh tenang. Di bak celup terbuka, rebusan kulit kayu tingi, tegeran, serta daun tarum didinginkan lalu direndam berulang hingga warna menyatu ke inti benang.',
      en: 'Wild silk cocoons from Garut are reeled without optical bleaches, keeping irregular slubs and a quiet matte fall. In open dye vats, boiled tingi and tegeran bark extracts plus fermented tarum indigo coat the yarns across repeated dips until tone stabilizes inside the core.',
    },
    imageSrc: '/images/editorial/provenance-raw-silk-macro.webp',
    imageAlt: {
      id: 'Makro serat sutra alam Garut gading mentah tanpa pemutih',
      en: 'Macro texture of unbleached Garut wild raw silk weave',
    },
  },
  {
    roman: 'III',
    code: {
      id: 'HULU III · JAWA TIMUR',
      en: 'ORIGIN III · EAST JAVA TANNERY',
    },
    title: {
      id: 'Kulit Samak Nabati dan Jahitan Tangan Linen',
      en: 'Tree-Bark Calfskin and Waxed Linen Stitch',
    },
    spec: {
      id: 'FULL-GRAIN TANPA KROM · POLES LILIN LEBAH',
      en: 'CHROME-FREE FULL-GRAIN · BEESWAX BURNISH',
    },
    body: {
      id: 'Lembaran kulit sapi full-grain direndam dalam drum kayu berisi tanin tumbuhan selama berminggu-minggu tanpa pelapis plastik sintetis. Tepi kulit diserut manual, digosok lilin lebah, lalu disatukan memakai teknik tusuk dua jarum agar tetap utuh bertahun-tahun.',
      en: 'Full-grain calfskin hides rest in wooden drums steeped with botanical bark tannins rather than synthetic chrome salts. Edges are skived by hand, sealed with raw beeswax, and joined using double-needle waxed linen saddle stitching built for decades of carry.',
    },
    imageSrc: '/images/editorial/provenance-leather-macro.webp',
    imageAlt: {
      id: 'Makro jahitan tangan kulit samak nabati di atas batu kapur',
      en: 'Macro photograph of vegetable-tanned leather saddle stitch',
    },
  },
];

export interface TailoringPrinciple {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  metric: LocalizedText;
}

export const TAILORING_CRAFT_COPY = {
  eyebrow: {
    id: 'MEJA POLA JAKARTA · KONSTRUKSI',
    en: 'JAKARTA PATTERN TABLE · CONSTRUCTION',
  },
  title: {
    id: 'Kerah Beskap dan Jahitan Terbuka untuk Udara Tropis',
    en: 'Measured Collar Geometry for Humid Climates',
  },
  lead: {
    id: 'Kain tenun ATBM selebar tujuh puluh lima sentimeter menuntut tata potong pola yang hemat dan cermat agar garis tenun tetap lurus mengikuti gravitasi tubuh.',
    en: 'Working with narrow 75 cm hand-loomed cloth demands interlocking pattern layouts so every stripe aligns straight along the wearer vertical line.',
  },
  body: {
    id: 'Di ruang potong Kemang, hampir seluruh atasan dan mantel ringan dibuat tanpa furing penuh. Sebagai pengganti, setiap kampuh dalam dibungkus rapi menggunakan bisban katun tipis agar bagian dalam busana tetap bersih, adem di suhu siang hari Jakarta, dan kuat saat dicuci berkali-kali.',
    en: 'In our Jakarta workroom, outer coats and shirting omit heavy synthetic linings. Instead, every interior seam allowance is encased cleanly in thin organic cotton bias tape so air passes through while inside construction stays orderly over years of laundering.',
  },
  imageCaption: {
    id: 'Proses penyematan kelepak mantel di meja pola Jakarta · Kanvas katun ringan dan kancing tanduk kerbau',
    en: 'Hand-basting jacket lapel roll in Jakarta · Light cotton interlining and buffalo horn shanks',
  },
  principles: [
    {
      id: 'seam',
      code: '01',
      title: {
        id: 'Kampuh Bungkus Bisban',
        en: 'Hong Kong Cotton-Bound Seams',
      },
      summary: {
        id: 'Seluruh tepi jahitan dalam dilapisi bisban katun poplin agar kulit tetap sejuk tanpa gesekan benang kasar atau furing poliester.',
        en: 'Interior seam edges are wrapped cleanly in crisp cotton poplin tape so air circulates without trapping heat inside synthetic linings.',
      },
      metric: {
        id: 'Tanpa furing sintetis',
        en: 'Zero polyester lining',
      },
    },
    {
      id: 'shoulder',
      code: '02',
      title: {
        id: 'Bahu Terstruktur Ringan',
        en: 'Natural Unpadded Shoulder Slope',
      },
      summary: {
        id: 'Garis bahu memakai selapis kain keras katun tenun bukan busa tebal, mengikuti sudut bahu pemakainya sejak minggu pertama.',
        en: 'Upper shoulders rely on flexible woven cotton haircloth rather than dense foam pads, settling around the wearer posture naturally.',
      },
      metric: {
        id: 'Bantalan 0 mm',
        en: '0 mm foam padding',
      },
    },
    {
      id: 'hardware',
      code: '03',
      title: {
        id: 'Tanduk Kerbau & Kerang Mutiara',
        en: 'Carved Buffalo Horn & Shell Hardware',
      },
      summary: {
        id: 'Kancing dibubut dari tanduk kerbau Jawa untuk mantel tebal dan kulit kerang alami untuk kemeja, dijahit memakai kaki benang berlilin.',
        en: 'Coat buttons are turned from Javanese buffalo horn and shirting buttons from freshwater shell, reinforced with hand-wrapped thread shanks.',
      },
      metric: {
        id: 'Tangkai benang berlilin',
        en: 'Hand-shanked fastening',
      },
    },
  ] satisfies TailoringPrinciple[],
};
