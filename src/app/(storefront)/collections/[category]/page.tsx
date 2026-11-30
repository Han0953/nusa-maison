import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { CatalogView } from '@/components/storefront/catalog/CatalogView';
import { SkeletonCardGrid } from '@/components/ui/Feedback';
import { SEED_CATEGORIES } from '@/data/categories';
import type { ProductCategorySlug } from '@/lib/types';

const VALID_CATEGORIES = new Set<string>(SEED_CATEGORIES.map((c) => c.slug));

export async function generateMetadata(props: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await props.params;
  const found = SEED_CATEGORIES.find((c) => c.slug === category);
  if (!found) {
    return { title: 'Koleksi' };
  }
  return { title: found.name.id };
}

export default async function CategoryCollectionsPage(props: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await props.params;
  if (!VALID_CATEGORIES.has(category)) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14">
          <SkeletonCardGrid count={4} />
        </div>
      }
    >
      <CatalogView fixedCategory={category as ProductCategorySlug} />
    </Suspense>
  );
}
