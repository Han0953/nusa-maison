import type { Category } from '@/lib/types';

export const SEED_CATEGORIES: Category[] = [
  {
    slug: 'outerwear',
    name: { id: 'Outerwear', en: 'Outerwear' },
    description: {
      id: 'Mantel beskap, mantel sutra alam, dan jaket tailoring berstruktur tegas dengan jahitan dalam tanpa furing.',
      en: 'Structured beskap coats, raw silk coats, and tailored jackets finished with clean unlined bound interiors.',
    },
    imageSrc: '/images/categories/cat-outerwear.webp',
    width: 960,
    height: 1280,
  },
  {
    slug: 'tailoring-tops',
    name: { id: 'Tailoring & Atasan', en: 'Tailoring & Tops' },
    description: {
      id: 'Kemeja luar lurik tenun tangan ATBM, kemeja poplin nila alami, dan tunik sutra alam Garut.',
      en: 'Hand-loomed ATBM lurik overshirts, natural indigo poplin shirts, and Garut raw silk tunics.',
    },
    imageSrc: '/images/categories/cat-tailoring-tops.webp',
    width: 960,
    height: 1280,
  },
  {
    slug: 'trousers',
    name: { id: 'Celana', en: 'Trousers' },
    description: {
      id: 'Celana lipit ganda lebar dan potongan lurus dari twill wol-katun tropis serta katun tenun rapat.',
      en: 'Double-pleated wide silhouettes and straight column cuts in tropical wool-cotton and dense woven twill.',
    },
    imageSrc: '/images/categories/cat-trousers.webp',
    width: 960,
    height: 1280,
  },
  {
    slug: 'leather-objects',
    name: { id: 'Kulit & Objek', en: 'Leather & Objects' },
    description: {
      id: 'Tas tote arsitektural dan dompet lipat dari kulit sapi samak nabati Jawa bertepi poles tangan.',
      en: 'Architectural totes and folded cases crafted from Javanese vegetable-tanned leather with burnished edges.',
    },
    imageSrc: '/images/categories/cat-leather-objects.webp',
    width: 960,
    height: 1280,
  },
];
