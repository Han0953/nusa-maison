import { Suspense } from 'react';
import { CatalogView } from '@/components/storefront/catalog/CatalogView';
import { SkeletonCardGrid } from '@/components/ui/Feedback';

export const metadata = {
  title: 'Koleksi',
};

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14">
          <SkeletonCardGrid count={6} />
        </div>
      }
    >
      <CatalogView />
    </Suspense>
  );
}
