'use client';

import { motion, useReducedMotion } from 'motion/react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { DURATIONS, EASE_OUT_EDITORIAL, sectionRevealProps } from '@/lib/motion';
import { usePreferences } from '@/providers/AppProviders';

export function AtelierView() {
  const { locale, t } = usePreferences();
  const reducedMotion = Boolean(useReducedMotion());

  const materialStudies = [
    {
      title: locale === 'en' ? 'Klaten Hand-Loomed ATBM Lurik' : 'Tenun Lurik ATBM Klaten',
      body:
        locale === 'en'
          ? 'Woven on traditional non-mechanized wooden looms where each throw of the shuttle imparts subtle tension irregularities. We use 340 gsm unbleached cotton dyed in soga bark extract for outerwear and lighter 245 gsm stripes for overshirts.'
          : 'Ditenun di atas alat tenun kayu bukan mesin yang memberi karakter ketegangan benang organik pada tiap helainya. Kami memilih bobot padat 340 gsm celupan kulit kayu soga untuk mantel beskap dan 245 gsm untuk kemeja luar.',
      src: '/images/editorial/provenance-lurik-macro.webp',
      alt:
        locale === 'en'
          ? 'Macro photograph of hand-loomed ATBM lurik fabric over raw teak'
          : 'Foto makro kain tenun lurik ATBM di atas kayu jati mentah',
      w: 1440,
      h: 1080,
    },
    {
      title: locale === 'en' ? 'Garut Unbleached Wild Silk' : 'Sutra Alam Garut Tanpa Pemutih',
      body:
        locale === 'en'
          ? 'Reeled from small-batch silk farms in West Java, retaining natural sericin slubs and a quiet matte luster. Used both in unbleached warm ivory tunics and deep volcanic obsidian long coats.'
          : 'Dipintal dari peternakan ulat sutra skala kecil di Jawa Barat dengan mempertahankan slub serat alami dan kilau matte yang tenang. Dipakai pada tunik gading mentah maupun mantel panjang obsidian.',
      src: '/images/editorial/provenance-raw-silk-macro.webp',
      alt:
        locale === 'en'
          ? 'Macro photograph of Garut unbleached raw silk weave'
          : 'Foto makro tekstur sutra alam Garut tanpa pemutih',
      w: 1440,
      h: 1080,
    },
    {
      title: locale === 'en' ? 'Javanese Vegetable-Tanned Leather' : 'Kulit Samak Nabati Jawa Timur',
      body:
        locale === 'en'
          ? 'Full-grain calfskin drum-tanned slowly using tree bark tannins without synthetic chrome coatings. Edges are beveled by hand, burnished with beeswax, and saddle-stitched with waxed linen thread.'
          : 'Kulit anak sapi full-grain disamak perlahan memakai tanin kulit kayu tanpa lapisan krom sintetis. Setiap tepi diserut, dipoles lilin lebah, dan dijahit tangan dengan benang linen berlilin.',
      src: '/images/editorial/provenance-leather-macro.webp',
      alt:
        locale === 'en'
          ? 'Macro photograph of vegetable-tanned leather saddle stitch'
          : 'Foto makro jahitan tangan kulit samak nabati di atas batu kapur',
      w: 1440,
      h: 1080,
    },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 lg:py-20 flex flex-col gap-20">
      {/* Header Split */}
      <motion.header
        initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-line pb-14"
      >
        <div className="lg:col-span-6 flex flex-col gap-5">
          <p className="t-eyebrow text-accent">NUSA MAISON · JAKARTA</p>
          <h1 className="t-hero text-ink">
            {locale === 'en' ? 'Atelier & Material Notes' : 'Atelier & Asal Material'}
          </h1>
          <p className="t-body t-dropcap text-ink-muted">
            {locale === 'en'
              ? 'NUSA MAISON is structured around slow cloth construction: unlined bound interior seams, natural horn and mother-of-pearl hardware, and patterns drafted to bridge tropical humidity with cool indoor climates.'
              : 'NUSA MAISON dibangun di atas disiplin konstruksi kain: jahitan dalam tanpa furing yang dibungkus bisban katun, kancing tanduk serta kerang alami, dan pola yang disesuaikan untuk iklim tropis maupun ruang sejuk.'}
          </p>
          <p className="text-xs text-ink-muted border-l-2 border-accent pl-3.5 py-1">
            {locale === 'en'
              ? 'Template transparency note: NUSA MAISON is a demonstration fashion brand for this storefront and CMS template; textile craft descriptions reference authentic Indonesian weaving traditions rather than named third-party suppliers.'
              : 'Catatan transparansi template: NUSA MAISON adalah brand demo untuk template storefront dan CMS ini; catatan kriya merujuk pada teknik tekstil Nusantara yang nyata, bukan klaim pemasok tertentu.'}
          </p>
        </div>

        <div className="lg:col-span-6 bg-surface overflow-hidden">
          <AppImage
            src="/images/editorial/atelier-tailoring-hands.webp"
            alt={
              locale === 'en'
                ? 'Tailor hands pinning raw linen jacket lapel in NUSA MAISON atelier'
                : 'Tangan penjahit menyematkan kelepak jaket linen di ruang atelier'
            }
            width={960}
            height={1280}
            priority="high"
            className="w-full h-auto object-cover"
          />
        </div>
      </motion.header>

      {/* Three Material Studies */}
      <section aria-label={locale === 'en' ? 'Material Studies' : 'Studi Material'} className="flex flex-col gap-16">
        {materialStudies.map((study, idx) => (
          <motion.article
            key={study.src}
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: DURATIONS.reveal, ease: EASE_OUT_EDITORIAL }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className={idx % 2 === 0 ? 'lg:col-span-7 bg-surface overflow-hidden' : 'lg:col-span-7 lg:order-2 bg-surface overflow-hidden'}>
              <AppImage
                src={study.src}
                alt={study.alt}
                width={study.w}
                height={study.h}
                className="w-full h-auto object-cover transition-transform duration-700 ease-out hover:scale-[1.015]"
              />
            </div>
            <div className={idx % 2 === 0 ? 'lg:col-span-5 flex flex-col gap-3' : 'lg:col-span-5 lg:order-1 flex flex-col gap-3'}>
              <span className="t-index text-lg text-accent">0{idx + 1}</span>
              <h2 className="t-display text-ink">{study.title}</h2>
              <p className="t-body text-ink-muted">{study.body}</p>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Emblem & Care Philosophy */}
      <motion.section
        {...sectionRevealProps(reducedMotion)}
        className="border-t border-line pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        <div className="lg:col-span-4 bg-surface overflow-hidden border border-line">
          <AppImage
            src="/images/brand/brand-emblem.webp"
            alt={
              locale === 'en'
                ? 'Debossed NUSA MAISON archival emblem on cotton rag paper'
                : 'Emblem cetak NUSA MAISON di atas kertas katun'
            }
            width={1024}
            height={1024}
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="lg:col-span-8 flex flex-col items-start gap-4">
          <h2 className="t-display text-ink">
            {locale === 'en' ? 'Garment Longevity & Repair' : 'Perawatan & Perbaikan Jangka Panjang'}
          </h2>
          <p className="t-body text-ink-muted">
            {locale === 'en'
              ? 'Natural vegetable dyes and unbleached fibers soften gradually across seasons. Avoid harsh optical brighteners, air garments on wide wooden hangers after wear, and contact the Jakarta atelier for horn button replacement or seam mending.'
              : 'Pewarna nabati alami dan serat tanpa pemutih melembut secara bertahap seiring waktu. Hindari detergen berpemutih optik, angin-anginkan busana di gantungan kayu lebar setelah dipakai, dan manfaatkan perbaikan kancing atau jahitan di atelier.'}
          </p>
          <AppLink
            href="/collections"
            className="nm-btn-primary inline-flex items-center justify-center min-h-11 px-6 py-3 bg-ink text-canvas border border-ink rounded-[2px] text-sm font-medium mt-2 transition-[color,border-color,transform] duration-300 active:scale-[0.97]"
          >
            <span className="relative z-10">{t('backToCollections')}</span>
          </AppLink>
        </div>
      </motion.section>
    </div>
  );
}
