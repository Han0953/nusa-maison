'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { BrandMonogram } from '@/components/ui/BrandMark';

gsap.registerPlugin(useGSAP);

let liftEventSent = false;

function signalIntroLift() {
  if (typeof document === 'undefined' || liftEventSent) return;
  liftEventSent = true;
  if (document.documentElement.getAttribute('data-intro') === 'active') {
    document.documentElement.setAttribute('data-intro', 'lifting');
  }
  window.dispatchEvent(new CustomEvent('nusa:intro-lift'));
}

function finishIntroState() {
  if (typeof document === 'undefined') return;
  signalIntroLift();
  document.documentElement.removeAttribute('data-intro');
  window.dispatchEvent(new CustomEvent('nusa:intro-complete'));
}

export function BrandIntroLoader() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const curtain = curtainRef.current;
      if (!curtain) return;
      if (document.documentElement.getAttribute('data-intro') !== 'active') {
        return;
      }

      liftEventSent = false;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        finishIntroState();
        return;
      }

      const word = curtain.querySelector('.nm-intro-word');
      const sub = curtain.querySelector('.nm-intro-sub');
      const eyebrow = curtain.querySelector('.nm-intro-eyebrow');
      const monogram = curtain.querySelector('.nm-intro-monogram');
      const bar = curtain.querySelector('.nm-intro-bar');

      const tl = gsap.timeline({
        onComplete: () => {
          finishIntroState();
        },
      });
      tlRef.current = tl;

      tl.fromTo(
        monogram,
        { opacity: 0.35, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' },
        0
      )
        .fromTo(
          eyebrow,
          { opacity: 0.3, y: 8 },
          { opacity: 1, y: 0, duration: 0.62, ease: 'power3.out' },
          0.05
        )
        .fromTo(
          word,
          { yPercent: 34, opacity: 0.28 },
          { yPercent: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
          0.04
        )
        .fromTo(
          sub,
          { opacity: 0.25, y: 8 },
          { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out' },
          0.16
        )
        .fromTo(
          bar,
          { scaleX: 0.06 },
          { scaleX: 1, duration: 1.05, ease: 'power2.inOut' },
          0.08
        )
        .add(() => {
          curtain.style.pointerEvents = 'none';
        }, 1.12)
        .to(
          curtain,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.74,
            ease: 'power4.inOut',
          },
          1.15
        )
        // Fire Hero entrance smoothly as the curtain sweeps upward (zero visible flash before reveal)
        .add(() => {
          signalIntroLift();
        }, 1.32);
    },
    { scope: curtainRef }
  );

  // Failsafe so slow main-thread startup never leaves the curtain stuck
  useEffect(() => {
    if (document.documentElement.getAttribute('data-intro') !== 'active') return;
    const timer = window.setTimeout(() => {
      finishIntroState();
    }, 3400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      onClick={() => {
        if (curtainRef.current) {
          curtainRef.current.style.pointerEvents = 'none';
        }
        if (tlRef.current) {
          tlRef.current.timeScale(2.8);
        } else {
          finishIntroState();
        }
      }}
      className="nm-intro-curtain fixed inset-0 z-[95] hidden flex-col items-center justify-center bg-canvas text-ink px-6 select-none overflow-hidden"
    >
      {/* Architectural Corner Marks */}
      <span className="pointer-events-none absolute top-5 left-5 sm:top-8 sm:left-8 w-5 h-5 border-t border-l border-line" />
      <span className="pointer-events-none absolute top-5 right-5 sm:top-8 sm:right-8 w-5 h-5 border-t border-r border-line" />
      <span className="pointer-events-none absolute bottom-5 left-5 sm:bottom-8 sm:left-8 w-5 h-5 border-b border-l border-line" />
      <span className="pointer-events-none absolute bottom-5 right-5 sm:bottom-8 sm:right-8 w-5 h-5 border-b border-r border-line" />

      <div className="flex flex-col items-center text-center gap-4 sm:gap-5 max-w-4xl">
        <div className="nm-intro-monogram text-ink">
          <BrandMonogram className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        <p className="nm-intro-eyebrow t-eyebrow text-ink-muted">
          ATELIER JAKARTA · ARSIP AW26
        </p>

        <div className="overflow-hidden py-1">
          <p className="nm-intro-word font-serif font-light text-[clamp(2.25rem,7.8vw,6.25rem)] tracking-[0.24em] sm:tracking-[0.34em] uppercase leading-none text-ink pl-[0.24em] sm:pl-[0.34em]">
            NUSA MAISON
          </p>
        </div>

        <p className="nm-intro-sub t-editorial-italic text-base sm:text-xl text-ink-muted">
          Arsitektur Kain Nusantara
        </p>

        <div className="w-36 sm:w-52 h-px bg-line overflow-hidden mt-2">
          <div className="nm-intro-bar w-full h-full bg-accent origin-left" />
        </div>
      </div>
    </div>
  );
}
