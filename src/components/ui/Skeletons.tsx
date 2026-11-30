import { clsx } from 'clsx';

function Bar({ className }: { className?: string }) {
  return <div aria-hidden="true" className={clsx('bg-surface rounded-[2px] animate-pulse', className)} />;
}

function desktopCatalogSpan(index: number): string {
  const pos = index % 6;
  if (pos === 0) return 'lg:col-span-6';
  if (pos === 1 || pos === 2) return 'lg:col-span-3';
  return 'lg:col-span-4';
}

export function CatalogSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 flex flex-col gap-8"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-line pb-8">
        <Bar className="h-3 w-28" />
        <Bar className="h-10 w-64 sm:w-80" />
        <Bar className="h-4 w-full max-w-[52ch]" />
      </div>

      {/* Category & Sort Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[0, 1, 2, 3].map((idx) => (
            <Bar key={idx} className="h-10 w-24" />
          ))}
        </div>
        <Bar className="h-10 w-44" />
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 sm:gap-x-6 gap-y-10">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className={clsx('flex flex-col gap-3', desktopCatalogSpan(idx))}>
            <div className="w-full aspect-[3/4] bg-surface animate-pulse border border-line/60" />
            <div className="flex items-center justify-between gap-2">
              <Bar className="h-3 w-20" />
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-surface animate-pulse" />
                <span className="h-3 w-3 rounded-full bg-surface animate-pulse" />
              </div>
            </div>
            <Bar className="h-5 w-3/4" />
            <Bar className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-8 lg:py-12 flex flex-col gap-8"
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <Bar className="h-3 w-16" />
        <Bar className="h-3 w-24" />
        <Bar className="h-3 w-32" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Gallery Column */}
        <div className="md:col-span-7 flex flex-col gap-4">
          <div className="w-full aspect-[3/4] bg-surface animate-pulse border border-line/60" />
          <div className="hidden md:grid grid-cols-2 gap-4">
            <div className="w-full aspect-[3/4] bg-surface animate-pulse border border-line/60" />
            <div className="w-full aspect-[3/4] bg-surface animate-pulse border border-line/60" />
          </div>
        </div>

        {/* Right Sticky Purchase Column */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3 border-b border-line pb-5">
            <Bar className="h-3 w-28" />
            <Bar className="h-9 w-4/5" />
            <Bar className="h-4 w-2/3" />
            <Bar className="h-6 w-36 mt-1" />
          </div>

          {/* Swatches */}
          <div className="flex flex-col gap-2.5">
            <Bar className="h-3 w-24" />
            <div className="flex gap-2">
              <div className="h-9 w-24 bg-surface rounded-[2px] animate-pulse" />
              <div className="h-9 w-24 bg-surface rounded-[2px] animate-pulse" />
            </div>
          </div>

          {/* Size Grid */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <Bar className="h-3 w-20" />
              <Bar className="h-3 w-28" />
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Bar key={idx} className="h-11 w-full" />
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 pt-1">
            <Bar className="h-12 flex-1" />
            <Bar className="h-12 w-12 shrink-0" />
          </div>

          {/* Accordion Rows */}
          <div className="border-t border-line pt-4 flex flex-col gap-3">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="border-b border-line pb-3 flex items-center justify-between">
                <Bar className="h-4 w-40" />
                <Bar className="h-4 w-4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CheckoutSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-10 lg:py-14 flex flex-col gap-8"
    >
      <div className="flex flex-col gap-2 border-b border-line pb-6">
        <Bar className="h-3 w-28" />
        <Bar className="h-9 w-64" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Form Steps */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {[0, 1, 2].map((section) => (
            <div
              key={section}
              className="border border-line bg-elevated p-5 sm:p-6 flex flex-col gap-4"
            >
              <Bar className="h-5 w-44" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Bar className="h-11 w-full" />
                <Bar className="h-11 w-full" />
              </div>
              <Bar className="h-11 w-full" />
            </div>
          ))}
        </div>

        {/* Sticky Order Summary */}
        <div className="lg:col-span-5 border border-line bg-elevated p-5 sm:p-6 flex flex-col gap-5">
          <Bar className="h-5 w-40" />
          {[0, 1].map((item) => (
            <div key={item} className="flex items-center gap-3.5 py-2 border-b border-line">
              <div className="w-14 aspect-[3/4] bg-surface animate-pulse shrink-0" />
              <div className="flex-1 flex flex-col gap-2">
                <Bar className="h-4 w-3/4" />
                <Bar className="h-3 w-1/2" />
              </div>
              <Bar className="h-4 w-20 shrink-0" />
            </div>
          ))}
          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex justify-between">
              <Bar className="h-4 w-24" />
              <Bar className="h-4 w-28" />
            </div>
            <div className="flex justify-between">
              <Bar className="h-4 w-28" />
              <Bar className="h-4 w-24" />
            </div>
            <div className="flex justify-between pt-3 border-t border-line">
              <Bar className="h-5 w-20" />
              <Bar className="h-5 w-32" />
            </div>
          </div>
          <Bar className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
}

export function ReceiptSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="mx-auto max-w-[860px] px-4 sm:px-6 py-12 lg:py-16">
      <div className="border border-line bg-elevated p-6 sm:p-10 flex flex-col gap-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
          <div className="flex flex-col gap-3">
            <Bar className="h-5 w-36" />
            <Bar className="h-3 w-28" />
            <Bar className="h-9 w-56" />
            <Bar className="h-3 w-44" />
          </div>
          <Bar className="h-8 w-28" />
        </div>

        <div className="flex flex-col gap-4">
          {[0, 1].map((idx) => (
            <div key={idx} className="flex items-center gap-4 py-3 border-b border-line">
              <div className="w-16 aspect-[3/4] bg-surface animate-pulse shrink-0" />
              <div className="flex-1 flex flex-col gap-2">
                <Bar className="h-4 w-2/3" />
                <Bar className="h-3 w-1/3" />
              </div>
              <Bar className="h-4 w-24 shrink-0" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="flex flex-col gap-2.5">
            <Bar className="h-3 w-28" />
            <Bar className="h-4 w-48" />
            <Bar className="h-4 w-56" />
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between">
              <Bar className="h-4 w-24" />
              <Bar className="h-4 w-28" />
            </div>
            <div className="flex justify-between pt-2 border-t border-line">
              <Bar className="h-5 w-20" />
              <Bar className="h-5 w-32" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminOverviewSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-col gap-2">
          <Bar className="h-8 w-52" />
          <Bar className="h-3.5 w-80 max-w-full" />
        </div>
        <div className="flex gap-2">
          <Bar className="h-10 w-32" />
          <Bar className="h-10 w-32" />
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="border border-line bg-elevated p-5 flex flex-col gap-3">
            <Bar className="h-3 w-28" />
            <Bar className="h-9 w-16" />
            <Bar className="h-3 w-32" />
          </div>
        ))}
      </div>

      {/* Two-Column Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[0, 1].map((panel) => (
          <div key={panel} className="border border-line bg-elevated p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <Bar className="h-5 w-40" />
              <Bar className="h-3 w-20" />
            </div>
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex items-center justify-between gap-3 py-2 border-b border-line/60">
                <div className="flex flex-col gap-1.5 flex-1">
                  <Bar className="h-4 w-2/3" />
                  <Bar className="h-3 w-1/3" />
                </div>
                <Bar className="h-6 w-20 shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminTableSkeleton({ mode }: { mode: 'products' | 'orders' }) {
  return (
    <div aria-busy="true" aria-live="polite" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-col gap-2">
          <Bar className="h-8 w-48" />
          <Bar className="h-3.5 w-80 max-w-full" />
        </div>
        {mode === 'products' && <Bar className="h-11 w-36" />}
      </div>

      {mode === 'products' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Bar className="h-11 w-full" />
          <Bar className="h-11 w-full" />
          <Bar className="h-11 w-full" />
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5].map((tab) => (
            <Bar key={tab} className="h-10 w-24" />
          ))}
        </div>
      )}

      {/* Structured Table Rows */}
      <div className="border border-line bg-elevated overflow-hidden">
        <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-3 border-b border-line bg-surface/60">
          <Bar className="h-3 col-span-4" />
          <Bar className="h-3 col-span-2" />
          <Bar className="h-3 col-span-2" />
          <Bar className="h-3 col-span-2" />
          <Bar className="h-3 col-span-2" />
        </div>
        {[0, 1, 2, 3, 4].map((row) => (
          <div
            key={row}
            className="grid grid-cols-12 items-center gap-4 px-4 py-3.5 border-b border-line/70 last:border-b-0"
          >
            <div className="col-span-6 sm:col-span-4 flex items-center gap-3">
              {mode === 'products' && (
                <div className="w-10 h-12 bg-surface animate-pulse shrink-0" />
              )}
              <div className="flex flex-col gap-1.5 flex-1">
                <Bar className="h-4 w-4/5" />
                <Bar className="h-3 w-1/2" />
              </div>
            </div>
            <Bar className="h-4 col-span-3 sm:col-span-2" />
            <Bar className="hidden sm:block h-4 col-span-2" />
            <Bar className="hidden sm:block h-6 col-span-2" />
            <Bar className="h-8 col-span-3 sm:col-span-2" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminFormSectionsSkeleton({ sections = 3 }: { sections?: number }) {
  return (
    <div aria-busy="true" aria-live="polite" className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-col gap-2">
          <Bar className="h-8 w-52" />
          <Bar className="h-3.5 w-80 max-w-full" />
        </div>
        <div className="flex items-center gap-2">
          <Bar className="h-10 w-24" />
          <Bar className="h-10 w-36" />
        </div>
      </div>

      {Array.from({ length: sections }).map((_, idx) => (
        <div key={idx} className="border border-line bg-elevated p-5 sm:p-6 flex flex-col gap-5">
          <Bar className="h-5 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Bar className="h-3 w-28" />
              <Bar className="h-11 w-full" />
            </div>
            <div className="flex flex-col gap-2">
              <Bar className="h-3 w-32" />
              <Bar className="h-11 w-full" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Bar className="h-3 w-36" />
            <Bar className="h-20 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
