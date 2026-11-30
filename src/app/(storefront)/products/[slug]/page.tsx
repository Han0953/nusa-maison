import type { Metadata } from 'next';
import { ProductDetailView } from '@/components/storefront/product/ProductDetailView';
import { SEED_PRODUCTS } from '@/data/products';

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const found = SEED_PRODUCTS.find((p) => p.slug === slug);
  if (!found) {
    return { title: 'Busana Atelier' };
  }
  return {
    title: found.name.id,
    description: found.subtitle.id,
  };
}

export default async function ProductDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  return <ProductDetailView slug={slug} />;
}
