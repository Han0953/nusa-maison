import { AppLink } from '@/components/adapters/AppLink';

export default function NotFoundPage() {
  return (
    <main className="min-h-[70dvh] mx-auto max-w-[760px] px-4 sm:px-6 py-20 flex flex-col items-start justify-center gap-5">
      <p className="t-meta uppercase text-accent">404 · NUSA MAISON</p>
      <h1 className="t-display text-ink">Halaman Tidak Ditemukan</h1>
      <p className="t-body text-ink-muted">
        Tautan yang Anda buka tidak tersedia atau telah dipindahkan dari arsip musim ini.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <AppLink
          href="/"
          className="inline-flex items-center justify-center min-h-11 px-6 py-3 bg-ink text-canvas rounded-[2px] text-sm font-medium"
        >
          Kembali ke Beranda
        </AppLink>
        <AppLink
          href="/collections"
          className="inline-flex items-center justify-center min-h-11 px-6 py-3 border border-control rounded-[2px] text-sm font-medium text-ink"
        >
          Lihat Koleksi Musim Ini
        </AppLink>
      </div>
    </main>
  );
}
