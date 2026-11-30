import type { ReactNode } from 'react';
import { StorefrontShell } from '@/components/storefront/shell/StorefrontShell';

export default function StorefrontLayout({ children }: { children: ReactNode }) {
  return <StorefrontShell>{children}</StorefrontShell>;
}
