'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useRef } from 'react';
import { useAppPathname } from '@/components/adapters/navigation';
import { useOverlayUI } from '@/providers/AppProviders';

gsap.registerPlugin(ScrollTrigger);

export interface NusaScrollToDetail {
  target: number | string;
  immediate?: boolean;
  offset?: number;
}

export function dispatchLenisScrollTo(detail: NusaScrollToDetail) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<NusaScrollToDetail>('nusa:scroll-to', { detail }));
}

export function LenisProvider() {
  const pathname = useAppPathname();
  const { activeOverlay } = useOverlayUI();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleScrollToEvent = (event: Event) => {
      const custom = event as CustomEvent<NusaScrollToDetail>;
      const detail = custom.detail;
      if (!detail) return;
      lenis.scrollTo(detail.target, {
        immediate: Boolean(detail.immediate),
        offset: detail.offset ?? -80,
      });
    };

    window.addEventListener('nusa:scroll-to', handleScrollToEvent);

    return () => {
      window.removeEventListener('nusa:scroll-to', handleScrollToEvent);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Fall back to standard scroll when prefers-reduced-motion prevents Lenis instantiation
  useEffect(() => {
    const handleFallbackScrollTo = (event: Event) => {
      if (lenisRef.current) return;
      const custom = event as CustomEvent<NusaScrollToDetail>;
      const detail = custom.detail;
      if (!detail) return;
      if (typeof detail.target === 'number') {
        window.scrollTo({ top: detail.target, behavior: 'auto' });
      } else {
        const el = document.querySelector(detail.target);
        el?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };
    window.addEventListener('nusa:scroll-to', handleFallbackScrollTo);
    return () => window.removeEventListener('nusa:scroll-to', handleFallbackScrollTo);
  }, []);

  // Pause Lenis background scroll while dialogs/drawers are open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeOverlay.type !== 'none') {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeOverlay.type]);

  // Refresh ScrollTrigger & scroll cleanly when changing route
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.resize();
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
