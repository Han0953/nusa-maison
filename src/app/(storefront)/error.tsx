'use client';

import { AppLink } from '@/components/adapters/AppLink';
import { ErrorBanner } from '@/components/ui/Feedback';

export default function StorefrontError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-16 flex flex-col gap-6">
      <ErrorBanner
        message="Terjadi gangguan saat memuat halaman etalase. Silakan muat ulang tampilan."
        actionLabel="Muat Ulang"
        onAction={reset}
      />
      <div>
        <AppLink
          href="/"
          className="inline-flex items-center justify-center min-h-11 px-5 py-3 border border-control rounded-[2px] text-sm font-medium text-ink hover:bg-surface"
        >
          Kembali ke Beranda
        </AppLink>
      </div>
    </div>
  );
}
