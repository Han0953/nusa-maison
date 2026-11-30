import { Suspense } from 'react';
import { AdminProductsView } from '@/components/admin/AdminProductsView';

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<div className="h-64 bg-surface animate-pulse" />}>
      <AdminProductsView />
    </Suspense>
  );
}
