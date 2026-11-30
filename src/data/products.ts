import type { Product } from '@/lib/types';

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-soga-beskap',
    slug: 'soga-beskap-structured-coat',
    skuPrefix: 'NM-OUT-01',
    name: {
      id: 'Mantel Beskap Soga',
      en: 'Soga Structured Beskap Coat',
    },
    subtitle: {
      id: 'Tenun Lurik ATBM Pewarna Kulit Kayu Soga',
      en: 'ATBM Handwoven Lurik in Natural Soga Bark Dye',
    },
    category: 'outerwear',
    collectionTag: 'ARSIP AW26',
    materialTags: ['lurik-atbm'],
    price: { idr: 6850000, usd: 440 },
    status: 'published',
    featured: true,
    description: {
      id: 'Dipotong dengan kerah tegak bersih yang merujuk pada siluet beskap Jawa, dilengkapi plaket kancing tanduk gelap tersembunyi. Ditenun menggunakan alat tenun bukan mesin (ATBM) di Klaten dari katun organik berbobot padat dengan pewarna alami kulit kayu soga. Bagian dalam tanpa furing dengan jahitan bisban katun agar tetap sejuk dipakai di iklim tropis maupun ruang berpendingin.',
      en: 'Cut with a clean stand collar referencing the Javanese beskap silhouette, finished with a concealed dark horn button placket. Woven on hand-operated ATBM looms in Klaten from heavyweight organic cotton dyed in natural soga bark extract. Unlined interior with cotton bound seams for breathability across tropical and temperate climates.',
    },
    composition: {
      id: '100% katun organik tenun tangan ATBM (340 gsm); kancing tanduk kerbau alami.',
      en: '100% hand-loomed ATBM organic cotton (340 gsm); natural water buffalo horn buttons.',
    },
    careInstructions: {
      id: 'Cuci kering lembut (dry clean) saja. Hindari paparan sinar matahari langsung untuk menjaga rona soga alami.',
      en: 'Gentle dry clean only. Store away from direct sunlight to preserve the natural soga dye patina.',
    },
    originNote: {
      id: 'Ditenun di Klaten, Jawa Tengah; dipotong dan dijahit di Atelier NUSA MAISON Jakarta.',
      en: 'Handwoven in Klaten, Central Java; cut and tailored at NUSA MAISON Atelier Jakarta.',
    },
    modelFitNote: {
      id: 'Model tinggi 177 cm mengenakan ukuran M untuk jatuhan bahu terstruktur.',
      en: 'Model is 177 cm tall and wears size M for a structured shoulder line.',
    },
    measurementsCm: {
      XS: { chest: 100, shoulder: 43, sleeve: 59, length: 92 },
      S: { chest: 104, shoulder: 44.5, sleeve: 60.5, length: 94 },
      M: { chest: 108, shoulder: 46, sleeve: 62, length: 96 },
      L: { chest: 114, shoulder: 47.5, sleeve: 63.5, length: 98 },
      XL: { chest: 120, shoulder: 49, sleeve: 65, length: 100 },
    },
    colorways: [
      {
        code: 'soga-earth',
        label: { id: 'Tanah Soga', en: 'Soga Earth' },
        hex: '#8C4A27',
        mediaIds: ['med-beskap-01', 'med-beskap-02'],
      },
    ],
    variants: [
      { sku: 'NM-OUT-01-SOG-XS', colorCode: 'soga-earth', size: 'XS', stock: 4 },
      { sku: 'NM-OUT-01-SOG-S', colorCode: 'soga-earth', size: 'S', stock: 6 },
      { sku: 'NM-OUT-01-SOG-M', colorCode: 'soga-earth', size: 'M', stock: 5 },
      { sku: 'NM-OUT-01-SOG-L', colorCode: 'soga-earth', size: 'L', stock: 2 },
      { sku: 'NM-OUT-01-SOG-XL', colorCode: 'soga-earth', size: 'XL', stock: 0 },
    ],
    media: [
      {
        id: 'med-beskap-01',
        src: '/images/products/soga-beskap-coat-01.webp',
        alt: {
          id: 'Mantel Beskap Soga warna tanah soga tampak depan di studio',
          en: 'Soga Structured Beskap Coat in soga earth front studio view',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-beskap-02',
        src: '/images/products/soga-beskap-coat-02.webp',
        alt: {
          id: 'Mantel Beskap Soga dikenakan model dengan kerah tegak',
          en: 'Soga Structured Beskap Coat worn on model showing stand collar',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-pleated-trouser', 'prod-atelier-tote'],
    createdAt: '2026-10-10T09:00:00Z',
  },
  {
    id: 'prod-jelaga-coat',
    slug: 'jelaga-raw-silk-trench',
    skuPrefix: 'NM-OUT-02',
    name: {
      id: 'Mantel Sutra Jelaga',
      en: 'Jelaga Raw Silk Coat',
    },
    subtitle: {
      id: 'Sutra Alam Garut Tanpa Kilap Buatan',
      en: 'Garut Wild Raw Silk in Matte Obsidian Finish',
    },
    category: 'outerwear',
    collectionTag: 'ARSIP AW26',
    materialTags: ['sutra-alam'],
    price: { idr: 7400000, usd: 475 },
    status: 'published',
    featured: true,
    description: {
      id: 'Mantel panjang dengan kelepak kerah lebar serta jahitan bahu turun yang mengikuti gerak tubuh. Dibuat dari sutra alam Garut bertekstur slub kasar yang dicelup pekat warna obsidian jelaga dengan hasil akhir matte. Dilengkapi saku bilur dalam dan belahan belakang tinggi untuk keleluasaan melangkah.',
      en: 'Full-length coat shaped with wide notched lapels and a dropped shoulder that moves fluidly with the body. Crafted from Garut wild raw silk featuring natural slub texture dyed in matte volcanic obsidian. Finished with deep welt pockets and a tall rear vent for unrestricted stride.',
    },
    composition: {
      id: '100% sutra alam Garut (260 gsm); lapisan kantong katun voile.',
      en: '100% Garut wild raw silk (260 gsm); cotton voile pocket bags.',
    },
    careInstructions: {
      id: 'Cuci kering khusus sutra. Setrika uap suhu rendah dari sisi dalam.',
      en: 'Specialist silk dry clean only. Low steam press from the reverse side.',
    },
    originNote: {
      id: 'Serat dipintal di Garut, Jawa Barat; penjahitan di Atelier Jakarta.',
      en: 'Spun and woven in Garut, West Java; tailored in Jakarta Atelier.',
    },
    modelFitNote: {
      id: 'Model tinggi 178 cm mengenakan ukuran M untuk siluet longgar.',
      en: 'Model is 178 cm tall and wears size M for a relaxed drape.',
    },
    measurementsCm: {
      XS: { chest: 108, shoulder: 46, sleeve: 58, length: 116 },
      S: { chest: 112, shoulder: 47.5, sleeve: 59.5, length: 118 },
      M: { chest: 116, shoulder: 49, sleeve: 61, length: 120 },
      L: { chest: 122, shoulder: 50.5, sleeve: 62.5, length: 122 },
      XL: { chest: 128, shoulder: 52, sleeve: 64, length: 124 },
    },
    colorways: [
      {
        code: 'obsidian',
        label: { id: 'Jelaga Obsidian', en: 'Obsidian' },
        hex: '#1C1B1A',
        mediaIds: ['med-jelaga-01', 'med-jelaga-02'],
      },
    ],
    variants: [
      { sku: 'NM-OUT-02-OBS-XS', colorCode: 'obsidian', size: 'XS', stock: 0 },
      { sku: 'NM-OUT-02-OBS-S', colorCode: 'obsidian', size: 'S', stock: 5 },
      { sku: 'NM-OUT-02-OBS-M', colorCode: 'obsidian', size: 'M', stock: 4 },
      { sku: 'NM-OUT-02-OBS-L', colorCode: 'obsidian', size: 'L', stock: 3 },
      { sku: 'NM-OUT-02-OBS-XL', colorCode: 'obsidian', size: 'XL', stock: 2 },
    ],
    media: [
      {
        id: 'med-jelaga-01',
        src: '/images/products/jelaga-silk-coat-01.webp',
        alt: {
          id: 'Mantel Sutra Jelaga hitam matte tampak depan di studio',
          en: 'Jelaga Raw Silk Coat in matte obsidian studio front view',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-jelaga-02',
        src: '/images/products/jelaga-silk-coat-02.webp',
        alt: {
          id: 'Mantel Sutra Jelaga dikenakan di ruang arsitektural batu kapur',
          en: 'Jelaga Raw Silk Coat worn inside limestone courtyard',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-lurik-overshirt', 'prod-tenun-trouser'],
    createdAt: '2026-10-09T09:00:00Z',
  },
  {
    id: 'prod-kapur-jacket',
    slug: 'kapur-double-breasted-jacket',
    skuPrefix: 'NM-OUT-03',
    name: {
      id: 'Jaket Tailoring Kapur',
      en: 'Kapur Tailored Jacket',
    },
    subtitle: {
      id: 'Linen-Wol Terstruktur Kancing Tanduk Ganda',
      en: 'Structured Linen-Wool with Double Horn Buttons',
    },
    category: 'outerwear',
    collectionTag: 'ARSIP AW26',
    materialTags: ['linen-wol'],
    price: { idr: 5200000, usd: 335 },
    status: 'published',
    featured: true,
    description: {
      id: 'Jaket berkancing dua baris dengan kelepak lancip bersih dan pembentukan pinggang ringan yang menjaga ketegasan garis bahu. Ditenun dari paduan linen dan wol tropis berwarna kapur alami tanpa pemutih optik. Konstruksi setengah kanvas di bagian dada memastikan bentuk tetap rapi setelah bertahun pemakaian.',
      en: 'Double-breasted jacket cut with sharp peak lapels and gentle waist suppression that maintains a crisp shoulder line. Woven from an unbleached limestone-ecru linen and tropical wool blend. Half-canvas chest construction preserves structural integrity over years of wear.',
    },
    composition: {
      id: '62% linen Belgia tenun rapat, 38% wol tropis; kancing tanduk gelap.',
      en: '62% tightly woven Belgian linen, 38% tropical wool; dark horn buttons.',
    },
    careInstructions: {
      id: 'Cuci kering profesional; gantung pada gantungan kayu lebar.',
      en: 'Professional dry clean; store on a broad wooden shoulder hanger.',
    },
    originNote: {
      id: 'Konstruksi setengah kanvas dikerjakan tangan di Atelier Jakarta.',
      en: 'Half-canvas tailoring assembled by hand in Jakarta Atelier.',
    },
    modelFitNote: {
      id: 'Model tinggi 176 cm mengenakan ukuran S.',
      en: 'Model is 176 cm tall and wears size S.',
    },
    measurementsCm: {
      XS: { chest: 96, shoulder: 42, sleeve: 58.5, length: 73 },
      S: { chest: 100, shoulder: 43.5, sleeve: 60, length: 75 },
      M: { chest: 104, shoulder: 45, sleeve: 61.5, length: 77 },
      L: { chest: 110, shoulder: 46.5, sleeve: 63, length: 79 },
      XL: { chest: 116, shoulder: 48, sleeve: 64.5, length: 81 },
    },
    colorways: [
      {
        code: 'raw-ecru',
        label: { id: 'Kapur Alami', en: 'Raw Ecru' },
        hex: '#ECE6DA',
        mediaIds: ['med-kapur-01', 'med-kapur-02'],
      },
    ],
    variants: [
      { sku: 'NM-OUT-03-ECR-XS', colorCode: 'raw-ecru', size: 'XS', stock: 3 },
      { sku: 'NM-OUT-03-ECR-S', colorCode: 'raw-ecru', size: 'S', stock: 7 },
      { sku: 'NM-OUT-03-ECR-M', colorCode: 'raw-ecru', size: 'M', stock: 6 },
      { sku: 'NM-OUT-03-ECR-L', colorCode: 'raw-ecru', size: 'L', stock: 4 },
      { sku: 'NM-OUT-03-ECR-XL', colorCode: 'raw-ecru', size: 'XL', stock: 2 },
    ],
    media: [
      {
        id: 'med-kapur-01',
        src: '/images/products/kapur-tailored-jacket-01.webp',
        alt: {
          id: 'Jaket Tailoring Kapur kancing ganda warna kapur alami',
          en: 'Kapur Tailored Jacket double-breasted in raw ecru',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-kapur-02',
        src: '/images/products/kapur-tailored-jacket-02.webp',
        alt: {
          id: 'Jaket Tailoring Kapur dikenakan dengan tunik sutra alam',
          en: 'Kapur Tailored Jacket styled over raw silk tunic',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-sutra-tunic', 'prod-tenun-trouser'],
    createdAt: '2026-10-08T09:00:00Z',
  },
  {
    id: 'prod-lurik-overshirt',
    slug: 'lurik-atelier-overshirt',
    skuPrefix: 'NM-TOP-01',
    name: {
      id: 'Kemeja Luar Lurik Klaten',
      en: 'Klaten Lurik Overshirt',
    },
    subtitle: {
      id: 'Garis Vertikal Tenun Tangan ATBM',
      en: 'Hand-Loomed ATBM Vertical Stripe Cotton',
    },
    category: 'tailoring-tops',
    collectionTag: 'ARSIP AW26',
    materialTags: ['lurik-atbm'],
    price: { idr: 3150000, usd: 205 },
    status: 'published',
    featured: true,
    description: {
      id: 'Kemeja luar berpotongan kotak dengan saku samping tersembunyi pada jahitan sisi sehingga berfungsi sebagai pelapis luar ringan. Ditenun satu lembar demi satu lembar di Klaten dengan motif lurik garis vertikal arang dan kapur mentah. Kancing kerang mutiara berlubang empat dijahit silang dengan benang lilin kuat.',
      en: 'Boxy-cut overshirt featuring concealed side-seam welt pockets to serve as a light outer layer. Handwoven piece by piece in Klaten in charcoal and unbleached ecru vertical lurik stripes. Four-hole mother-of-pearl buttons are cross-stitched with waxed cotton thread.',
    },
    composition: {
      id: '100% katun pintal padat tenun ATBM (245 gsm); kancing kerang mutiara.',
      en: '100% heavyweight ATBM spun cotton (245 gsm); mother-of-pearl buttons.',
    },
    careInstructions: {
      id: 'Cuci tangan dengan air dingin dan detergen lembut; jemur mendatar di tempat teduh.',
      en: 'Hand wash cold with mild detergent; dry flat away from direct sunlight.',
    },
    originNote: {
      id: 'Tenun lurik ATBM dari Klaten; dijahit rapi dengan jahitan French seam.',
      en: 'ATBM lurik woven in Klaten; assembled with enclosed French seams.',
    },
    modelFitNote: {
      id: 'Model tinggi 179 cm mengenakan ukuran M.',
      en: 'Model is 179 cm tall and wears size M.',
    },
    measurementsCm: {
      XS: { chest: 106, shoulder: 45, sleeve: 59, length: 70 },
      S: { chest: 110, shoulder: 46.5, sleeve: 60, length: 72 },
      M: { chest: 114, shoulder: 48, sleeve: 61, length: 74 },
      L: { chest: 120, shoulder: 49.5, sleeve: 62.5, length: 76 },
      XL: { chest: 126, shoulder: 51, sleeve: 64, length: 78 },
    },
    colorways: [
      {
        code: 'obsidian',
        label: { id: 'Garis Jelaga Kapur', en: 'Obsidian & Ecru' },
        hex: '#343330',
        mediaIds: ['med-lurik-01', 'med-lurik-02'],
      },
    ],
    variants: [
      { sku: 'NM-TOP-01-OBS-XS', colorCode: 'obsidian', size: 'XS', stock: 5 },
      { sku: 'NM-TOP-01-OBS-S', colorCode: 'obsidian', size: 'S', stock: 8 },
      { sku: 'NM-TOP-01-OBS-M', colorCode: 'obsidian', size: 'M', stock: 6 },
      { sku: 'NM-TOP-01-OBS-L', colorCode: 'obsidian', size: 'L', stock: 4 },
      { sku: 'NM-TOP-01-OBS-XL', colorCode: 'obsidian', size: 'XL', stock: 3 },
    ],
    media: [
      {
        id: 'med-lurik-01',
        src: '/images/products/lurik-overshirt-01.webp',
        alt: {
          id: 'Kemeja Luar Lurik Klaten motif garis vertikal di depan dinding kapur',
          en: 'Klaten Lurik Overshirt vertical stripe against limestone wall',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-lurik-02',
        src: '/images/products/lurik-overshirt-02.webp',
        alt: {
          id: 'Kemeja Luar Lurik Klaten dipakai terbuka di atas kaus arang',
          en: 'Klaten Lurik Overshirt worn open over charcoal tee',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-jelaga-coat', 'prod-pleated-trouser'],
    createdAt: '2026-10-07T09:00:00Z',
  },
  {
    id: 'prod-tarum-shirt',
    slug: 'tarum-indigo-poplin-shirt',
    skuPrefix: 'NM-TOP-02',
    name: {
      id: 'Kemeja Poplin Tarum',
      en: 'Tarum Indigo Poplin Shirt',
    },
    subtitle: {
      id: 'Katun Poplin Pilin Padat Celupan Nila Alami',
      en: 'High-Twist Cotton Poplin in Natural Indigo',
    },
    category: 'tailoring-tops',
    collectionTag: 'ARSIP AW26',
    materialTags: ['katun-poplin'],
    price: { idr: 2650000, usd: 170 },
    status: 'published',
    featured: false,
    description: {
      id: 'Kemeja kerah tegak mandarin dengan yoke belakang lipit tunggal untuk kelonggaran gerak bahu. Kain poplin katun pilin padat dicelup berulang dalam rendaman pasta daun tarum alami hingga mencapai rona biru tua yang matang. Tekstur kainnya sejuk di kulit dan tetap rapi tanpa mudah kusut sepanjang hari.',
      en: 'Mandarin band-collar shirt engineered with a single box-pleat back yoke for shoulder mobility. High-twist cotton poplin is repeatedly dipped in natural tarum indigo vats to achieve a deep, even tone. Crisp against the skin with natural crease recovery throughout long wear.',
    },
    composition: {
      id: '100% katun poplin pilin padat (145 gsm); pewarna indigo tarum alami.',
      en: '100% high-twist cotton poplin (145 gsm); natural tarum indigo dye.',
    },
    careInstructions: {
      id: 'Cuci terpisah pada pencucian pertama dengan air dingin; jangan gunakan pemutih.',
      en: 'Wash separately on first cycle in cold water; do not bleach.',
    },
    originNote: {
      id: 'Pewarnaan nila alami dikerjakan secara bertahap di Yogyakarta.',
      en: 'Natural tarum indigo vat dyeing crafted in Yogyakarta.',
    },
    modelFitNote: {
      id: 'Model tinggi 177 cm mengenakan ukuran S.',
      en: 'Model is 177 cm tall and wears size S.',
    },
    measurementsCm: {
      XS: { chest: 100, shoulder: 43, sleeve: 59, length: 71 },
      S: { chest: 104, shoulder: 44.5, sleeve: 60.5, length: 73 },
      M: { chest: 108, shoulder: 46, sleeve: 62, length: 75 },
      L: { chest: 114, shoulder: 47.5, sleeve: 63.5, length: 77 },
      XL: { chest: 120, shoulder: 49, sleeve: 65, length: 79 },
    },
    colorways: [
      {
        code: 'deep-indigo',
        label: { id: 'Nila Tarum', en: 'Deep Indigo' },
        hex: '#2B4861',
        mediaIds: ['med-tarum-01', 'med-tarum-02'],
      },
    ],
    variants: [
      { sku: 'NM-TOP-02-IND-XS', colorCode: 'deep-indigo', size: 'XS', stock: 6 },
      { sku: 'NM-TOP-02-IND-S', colorCode: 'deep-indigo', size: 'S', stock: 7 },
      { sku: 'NM-TOP-02-IND-M', colorCode: 'deep-indigo', size: 'M', stock: 5 },
      { sku: 'NM-TOP-02-IND-L', colorCode: 'deep-indigo', size: 'L', stock: 0 },
      { sku: 'NM-TOP-02-IND-XL', colorCode: 'deep-indigo', size: 'XL', stock: 4 },
    ],
    media: [
      {
        id: 'med-tarum-01',
        src: '/images/products/tarum-poplin-shirt-01.webp',
        alt: {
          id: 'Kemeja Poplin Tarum biru nila kerah mandarin tampak depan',
          en: 'Tarum Indigo Poplin Shirt with mandarin collar studio view',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-tarum-02',
        src: '/images/products/tarum-poplin-shirt-02.webp',
        alt: {
          id: 'Kemeja Poplin Tarum dikenakan model dalam pencahayaan lembut',
          en: 'Tarum Indigo Poplin Shirt worn on model in soft daylight',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-pleated-trouser', 'prod-atelier-tote'],
    createdAt: '2026-10-06T09:00:00Z',
  },
  {
    id: 'prod-sutra-tunic',
    slug: 'sutra-draped-tunic',
    skuPrefix: 'NM-TOP-03',
    name: {
      id: 'Tunik Sutra Alam',
      en: 'Sutra Alam Draped Tunic',
    },
    subtitle: {
      id: 'Plaket Kancing Tersembunyi & Belahan Sisi Tinggi',
      en: 'Concealed Placket & High Side Slits',
    },
    category: 'tailoring-tops',
    collectionTag: 'ARSIP AW26',
    materialTags: ['sutra-alam'],
    price: { idr: 3450000, usd: 225 },
    status: 'published',
    featured: false,
    description: {
      id: 'Tunik panjang selutut dengan kerah bulat rata leher, plaket kancing tersembunyi penuh, serta belahan tinggi di kedua sisi untuk jatuhan ringan. Menggunakan sutra alam Garut tanpa proses pemutihan kimia sehingga warna gading hangat dan bintik serat alaminya tetap utuh. Mudah dipadukan di bawah jaket tailoring maupun berdiri sendiri bersama celana lurus.',
      en: 'Knee-length tunic with a flush jewel neckline, concealed full-length placket, and tall side slits for unrestricted movement. Woven from unbleached Garut raw silk that retains its warm natural ivory tone and organic slub character. Layers cleanly beneath tailored outerwear or pairs directly with straight trousers.',
    },
    composition: {
      id: '100% sutra alam Garut (175 gsm) tanpa pemutih.',
      en: '100% unbleached Garut wild raw silk (175 gsm).',
    },
    careInstructions: {
      id: 'Cuci kering lembut; jangan diperas.',
      en: 'Gentle dry clean only; do not wring.',
    },
    originNote: {
      id: 'Ditenun di Garut dengan proses finishing pencucian air lembut.',
      en: 'Woven in Garut and finished with a soft cold-water wash.',
    },
    modelFitNote: {
      id: 'Model tinggi 176 cm mengenakan ukuran S.',
      en: 'Model is 176 cm tall and wears size S.',
    },
    measurementsCm: {
      XS: { chest: 104, shoulder: 42, sleeve: 57, length: 94 },
      S: { chest: 108, shoulder: 43.5, sleeve: 58.5, length: 96 },
      M: { chest: 112, shoulder: 45, sleeve: 60, length: 98 },
      L: { chest: 118, shoulder: 46.5, sleeve: 61.5, length: 100 },
      XL: { chest: 124, shoulder: 48, sleeve: 63, length: 102 },
    },
    colorways: [
      {
        code: 'raw-ecru',
        label: { id: 'Gading Sutra', en: 'Raw Ecru' },
        hex: '#EAE3D3',
        mediaIds: ['med-sutra-01', 'med-sutra-02'],
      },
    ],
    variants: [
      { sku: 'NM-TOP-03-ECR-XS', colorCode: 'raw-ecru', size: 'XS', stock: 4 },
      { sku: 'NM-TOP-03-ECR-S', colorCode: 'raw-ecru', size: 'S', stock: 6 },
      { sku: 'NM-TOP-03-ECR-M', colorCode: 'raw-ecru', size: 'M', stock: 2 },
      { sku: 'NM-TOP-03-ECR-L', colorCode: 'raw-ecru', size: 'L', stock: 5 },
      { sku: 'NM-TOP-03-ECR-XL', colorCode: 'raw-ecru', size: 'XL', stock: 3 },
    ],
    media: [
      {
        id: 'med-sutra-01',
        src: '/images/products/sutra-draped-tunic-01.webp',
        alt: {
          id: 'Tunik Sutra Alam gading plaket tersembunyi di studio',
          en: 'Sutra Alam Draped Tunic in raw ecru concealed placket view',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-sutra-02',
        src: '/images/products/sutra-draped-tunic-02.webp',
        alt: {
          id: 'Tunik Sutra Alam dikenakan model memperlihatkan kilau matte sutra',
          en: 'Sutra Alam Draped Tunic worn on model showing matte silk luster',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-kapur-jacket', 'prod-tenun-trouser'],
    createdAt: '2026-10-05T09:00:00Z',
  },
  {
    id: 'prod-pleated-trouser',
    slug: 'arsitektur-pleated-trouser',
    skuPrefix: 'NM-TRS-01',
    name: {
      id: 'Celana Lipit Lebar',
      en: 'Architectural Wide Trouser',
    },
    subtitle: {
      id: 'Twill Wol-Katun Tropis Lipit Depan Ganda',
      en: 'Double-Pleated Tropical Wool-Cotton Twill',
    },
    category: 'trousers',
    collectionTag: 'ARSIP AW26',
    materialTags: ['wol-katun'],
    price: { idr: 3250000, usd: 210 },
    status: 'published',
    featured: false,
    description: {
      id: 'Celana berpinggang tinggi dengan dua lipit dalam menghadap ke luar yang memberi volume arsitektural rapi hingga ke mata kaki. Terbuat dari twill wol-katun tropis berbobot sedang dengan kaitan pinggang perpanjangan tersembunyi. Lapisan lutut berbahan cupro menjaga jatuhan lipit depan selalu tajam saat melangkah.',
      en: 'High-waisted trousers shaped with deep double forward pleats that hold an architectural line down to the hem. Cut from midweight tropical wool-cotton twill with an extended concealed waist tab. Cupro half-lining to the knee preserves crisp front drape in motion.',
    },
    composition: {
      id: '55% wol tropis, 45% katun twill (265 gsm); pelapis lutut cupro.',
      en: '55% tropical wool, 45% cotton twill (265 gsm); cupro knee lining.',
    },
    careInstructions: {
      id: 'Cuci kering saja; press lipit dengan kain pelapis.',
      en: 'Dry clean only; press pleats with a damp pressing cloth.',
    },
    originNote: {
      id: 'Dijahit dengan metode konstruksi ban pinggang sartorial klasik.',
      en: 'Constructed with traditional sartorial split waistband tailoring.',
    },
    modelFitNote: {
      id: 'Model tinggi 177 cm mengenakan ukuran M.',
      en: 'Model is 177 cm tall and wears size M.',
    },
    measurementsCm: {
      XS: { waist: 68, hip: 102, inseam: 76, hemWidth: 27 },
      S: { waist: 73, hip: 106, inseam: 77, hemWidth: 28 },
      M: { waist: 78, hip: 112, inseam: 78, hemWidth: 29 },
      L: { waist: 84, hip: 118, inseam: 79, hemWidth: 30 },
      XL: { waist: 90, hip: 124, inseam: 80, hemWidth: 31 },
    },
    colorways: [
      {
        code: 'obsidian',
        label: { id: 'Jelaga Arang', en: 'Obsidian' },
        hex: '#1E2021',
        mediaIds: ['med-pleated-01', 'med-pleated-02'],
      },
    ],
    variants: [
      { sku: 'NM-TRS-01-OBS-XS', colorCode: 'obsidian', size: 'XS', stock: 5 },
      { sku: 'NM-TRS-01-OBS-S', colorCode: 'obsidian', size: 'S', stock: 7 },
      { sku: 'NM-TRS-01-OBS-M', colorCode: 'obsidian', size: 'M', stock: 6 },
      { sku: 'NM-TRS-01-OBS-L', colorCode: 'obsidian', size: 'L', stock: 4 },
      { sku: 'NM-TRS-01-OBS-XL', colorCode: 'obsidian', size: 'XL', stock: 2 },
    ],
    media: [
      {
        id: 'med-pleated-01',
        src: '/images/products/pleated-wide-trouser-01.webp',
        alt: {
          id: 'Celana Lipit Lebar warna jelaga arang tampak depan',
          en: 'Architectural Wide Trouser in obsidian studio front view',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-pleated-02',
        src: '/images/products/pleated-wide-trouser-02.webp',
        alt: {
          id: 'Celana Lipit Lebar dipakai melangkah di lantai batu travertin',
          en: 'Architectural Wide Trouser worn walking across travertine stone',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-soga-beskap', 'prod-tarum-shirt'],
    createdAt: '2026-10-04T09:00:00Z',
  },
  {
    id: 'prod-tenun-trouser',
    slug: 'tenun-straight-column-pant',
    skuPrefix: 'NM-TRS-02',
    name: {
      id: 'Celana Lurus Tenun',
      en: 'Tenun Column Trouser',
    },
    subtitle: {
      id: 'Twill Katun Tenun Rapat Rona Kapur Alami',
      en: 'Dense Woven Cotton Twill in Raw Ecru',
    },
    category: 'trousers',
    collectionTag: 'ARSIP AW26',
    materialTags: ['katun-twill'],
    price: { idr: 2950000, usd: 190 },
    status: 'published',
    featured: false,
    description: {
      id: 'Celana berpotongan kolom lurus tanpa lipit pinggang untuk garis vertikal bersih dari pinggul hingga ujung kaki. Menggunakan twill katun tenun rapat tanpa pemutihan kimia dengan benang jahit ganda berwarna senada. Kantong belakang dengan kancing tanduk menjaga tampilan siluet belakang tetap rata.',
      en: 'Flat-front straight column trousers tailored for a clean vertical line from hip to ankle. Woven from dense unbleached cotton twill with tonal twin-needle topstitching. Rear welt pockets fasten with recessed horn buttons to keep the profile smooth.',
    },
    composition: {
      id: '100% katun organik tenun twill rapat (310 gsm).',
      en: '100% dense woven organic cotton twill (310 gsm).',
    },
    careInstructions: {
      id: 'Cuci mesin siklus lembut dengan air dingin; jemur gantung.',
      en: 'Gentle machine wash cold; line dry in shade.',
    },
    originNote: {
      id: 'Ditenun di Jawa Tengah dengan benang katun sisir tanpa pemutih.',
      en: 'Woven in Central Java using unbleached combed cotton yarns.',
    },
    modelFitNote: {
      id: 'Model tinggi 176 cm mengenakan ukuran S.',
      en: 'Model is 176 cm tall and wears size S.',
    },
    measurementsCm: {
      XS: { waist: 67, hip: 98, inseam: 75, hemWidth: 22 },
      S: { waist: 72, hip: 102, inseam: 76, hemWidth: 23 },
      M: { waist: 77, hip: 108, inseam: 77, hemWidth: 24 },
      L: { waist: 83, hip: 114, inseam: 78, hemWidth: 25 },
      XL: { waist: 89, hip: 120, inseam: 79, hemWidth: 26 },
    },
    colorways: [
      {
        code: 'raw-ecru',
        label: { id: 'Kapur Mentah', en: 'Raw Ecru' },
        hex: '#E8E2D5',
        mediaIds: ['med-tenun-01', 'med-tenun-02'],
      },
    ],
    variants: [
      { sku: 'NM-TRS-02-ECR-XS', colorCode: 'raw-ecru', size: 'XS', stock: 5 },
      { sku: 'NM-TRS-02-ECR-S', colorCode: 'raw-ecru', size: 'S', stock: 8 },
      { sku: 'NM-TRS-02-ECR-M', colorCode: 'raw-ecru', size: 'M', stock: 6 },
      { sku: 'NM-TRS-02-ECR-L', colorCode: 'raw-ecru', size: 'L', stock: 4 },
      { sku: 'NM-TRS-02-ECR-XL', colorCode: 'raw-ecru', size: 'XL', stock: 3 },
    ],
    media: [
      {
        id: 'med-tenun-01',
        src: '/images/products/tenun-column-trouser-01.webp',
        alt: {
          id: 'Celana Lurus Tenun warna kapur mentah digantung di depan kolom atelier',
          en: 'Tenun Column Trouser in raw ecru hanging against atelier column',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-tenun-02',
        src: '/images/products/tenun-column-trouser-02.webp',
        alt: {
          id: 'Celana Lurus Tenun dikenakan dengan sepatu kulit gelap',
          en: 'Tenun Column Trouser worn with minimalist dark leather shoes',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-kapur-jacket', 'prod-sutra-tunic'],
    createdAt: '2026-10-03T09:00:00Z',
  },
  {
    id: 'prod-atelier-tote',
    slug: 'kulit-atelier-tote',
    skuPrefix: 'NM-LTH-01',
    name: {
      id: 'Tas Tote Kulit Nabati',
      en: 'Vegetable-Tanned Atelier Tote',
    },
    subtitle: {
      id: 'Kulit Anak Sapi Full-Grain Jawa Bertepi Poles Tangan',
      en: 'Full-Grain Javanese Calfskin with Burnished Edges',
    },
    category: 'leather-objects',
    collectionTag: 'ARSIP AW26',
    materialTags: ['kulit-nabati'],
    price: { idr: 5900000, usd: 380 },
    status: 'published',
    featured: true,
    description: {
      id: 'Tas tote berbentuk persegi panjang berdiri tegak dengan konstruksi lipatan sudut bawah yang diperkuat. Dibuat dari kulit anak sapi full-grain samak nabati asal Jawa Timur yang semakin berkilau alami seiring pemakaian. Bagian dalam dilapisi kanvas katun mentah lengkap dengan kantong ritsleting untuk perangkat 15 inci.',
      en: 'Structured rectangular tote anchored by reinforced corner gussets so the silhouette stands upright. Crafted from East Javanese vegetable-tanned full-grain calfskin that develops a deeper patina over time. Interior lined in raw cotton duck canvas with an internal pocket sized for a 15-inch laptop.',
    },
    composition: {
      id: '100% kulit anak sapi samak nabati full-grain; pelapis kanvas katun mentah.',
      en: '100% full-grain vegetable-tanned calfskin; unbleached cotton duck lining.',
    },
    careInstructions: {
      id: 'Sekali dalam enam bulan olesi balsam kulit netral; simpan dalam kantong kain katun.',
      en: 'Condition lightly every six months with neutral beeswax balm; store in cotton dust bag.',
    },
    originNote: {
      id: 'Kulit disamak nabati di Jawa Timur; dijahit dan dipoles tepi di bengkel kulit Bandung.',
      en: 'Vegetable-tanned in East Java; saddle-stitched and edge-burnished in Bandung.',
    },
    modelFitNote: {
      id: 'Ukuran tunggal (OS) dirancang muat laptop 15 inci dan dokumen arsip A4.',
      en: 'One Size (OS) proportioned to carry a 15-inch laptop and A4 folio.',
    },
    measurementsCm: {
      OS: { width: 38, height: 34, depth: 13, handleDrop: 24 },
    },
    colorways: [
      {
        code: 'soga-earth',
        label: { id: 'Kastanye Soga', en: 'Chestnut Soga' },
        hex: '#5E3824',
        mediaIds: ['med-tote-01', 'med-tote-02'],
      },
    ],
    variants: [
      { sku: 'NM-LTH-01-SOG-OS', colorCode: 'soga-earth', size: 'OS', stock: 5 },
    ],
    media: [
      {
        id: 'med-tote-01',
        src: '/images/products/atelier-leather-tote-01.webp',
        alt: {
          id: 'Tas Tote Kulit Nabati warna kastanye berdiri di atas batu kapur',
          en: 'Vegetable-Tanned Atelier Tote in chestnut resting on limestone plinth',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-tote-02',
        src: '/images/products/atelier-leather-tote-02.webp',
        alt: {
          id: 'Tas Tote Kulit Nabati dibawa bersama mantel wol arang gelap',
          en: 'Vegetable-Tanned Atelier Tote carried against dark charcoal coat',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-soga-beskap', 'prod-soga-cardholder'],
    createdAt: '2026-10-02T09:00:00Z',
  },
  {
    id: 'prod-soga-cardholder',
    slug: 'soga-structured-cardholder',
    skuPrefix: 'NM-LTH-02',
    name: {
      id: 'Dompet Kartu Lipat Soga',
      en: 'Soga Folded Card Case',
    },
    subtitle: {
      id: 'Kulit Samak Nabati Jahitan Tangan Benang Linen',
      en: 'Hand-Stitched Vegetable-Tanned Leather Case',
    },
    category: 'leather-objects',
    collectionTag: 'ARSIP AW26',
    materialTags: ['kulit-nabati'],
    price: { idr: 1450000, usd: 95 },
    status: 'published',
    featured: false,
    description: {
      id: 'Dompet kartu berkonstruksi lipatan origami tanpa perekat berlebih dengan tepi yang dipoles lilin lebah. Dijahit tangan menggunakan metode saddle stitch benang linen berlilin agar tidak mudah terurai meski satu simpul putus. Menampung hingga delapan kartu dan uang kertas lipat dalam profil ramping saku kemeja.',
      en: 'Origami-folded card case assembled without bulk adhesives and sealed with beeswax edge burnishing. Hand-sewn with waxed linen saddle stitching so seams remain locked even under heavy daily use. Holds up to eight cards plus folded notes inside a slim breast-pocket profile.',
    },
    composition: {
      id: '100% kulit sapi samak nabati lapis penuh; benang linen berlilin.',
      en: '100% full-grain vegetable-tanned leather; waxed linen thread.',
    },
    careInstructions: {
      id: 'Lap lembut dengan kain kering bila terkena air hujan.',
      en: 'Blot gently with a dry cotton cloth if exposed to rain.',
    },
    originNote: {
      id: 'Dikerjakan satu per satu dengan jahitan tangan di bengkel kulit Bandung.',
      en: 'Individually hand-stitched in our Bandung leather workshop.',
    },
    modelFitNote: {
      id: 'Ukuran tunggal (OS) dengan ketebalan terlipat 1,2 cm.',
      en: 'One Size (OS) measuring 1.2 cm folded thickness.',
    },
    measurementsCm: {
      OS: { width: 10.5, height: 7.5, depth: 1.2 },
    },
    colorways: [
      {
        code: 'soga-earth',
        label: { id: 'Terakota Soga', en: 'Soga Terracotta' },
        hex: '#7B482B',
        mediaIds: ['med-card-01', 'med-card-02'],
      },
    ],
    variants: [
      { sku: 'NM-LTH-02-SOG-OS', colorCode: 'soga-earth', size: 'OS', stock: 2 },
    ],
    media: [
      {
        id: 'med-card-01',
        src: '/images/products/soga-card-case-01.webp',
        alt: {
          id: 'Dompet Kartu Lipat Soga di atas permukaan batu kapur bertekstur',
          en: 'Soga Folded Card Case resting on textured limestone surface',
        },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-card-02',
        src: '/images/products/soga-card-case-02.webp',
        alt: {
          id: 'Detail ketebalan tipis Dompet Kartu Lipat Soga saat digenggam',
          en: 'Close-up of Soga Folded Card Case held in hand showing slim profile',
        },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: ['prod-atelier-tote', 'prod-kapur-jacket'],
    createdAt: '2026-10-01T09:00:00Z',
  },
];
