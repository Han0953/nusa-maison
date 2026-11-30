'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function useAppRouter() {
  return useRouter();
}

export function useAppPathname() {
  return usePathname();
}

export function useAppSearchParams() {
  return useSearchParams();
}
