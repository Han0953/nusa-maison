'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body className="min-h-dvh flex items-center justify-center p-6 bg-[#F6F4EF] text-[#161513]">
        <div className="max-w-md border border-[#D6D1C6] p-8 flex flex-col gap-4">
          <h1 className="text-2xl font-serif">Terjadi Gangguan Aplikasi</h1>
          <p className="text-sm text-[#545049]">
            Silakan coba muat ulang sesi halaman untuk melanjutkan.
          </p>
          <button
            type="button"
            onClick={reset}
            className="min-h-11 px-5 py-2.5 bg-[#161513] text-[#F6F4EF] text-sm font-medium w-fit"
          >
            Muat Ulang
          </button>
        </div>
      </body>
    </html>
  );
}
