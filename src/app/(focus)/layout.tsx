import type { ReactNode } from 'react';
import { FocusCheckoutShell } from '@/components/storefront/shell/FocusCheckoutShell';

export default function FocusLayout({ children }: { children: ReactNode }) {
  return <FocusCheckoutShell>{children}</FocusCheckoutShell>;
}
