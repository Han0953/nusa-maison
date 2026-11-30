'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Act1Presence } from '@/components/storefront/home/Act1Presence';
import { Act2Provenance } from '@/components/storefront/home/Act2Provenance';
import { Act3CollectionPeak } from '@/components/storefront/home/Act3CollectionPeak';
import { Act4Silhouettes } from '@/components/storefront/home/Act4Silhouettes';
import { Act5AtelierClose } from '@/components/storefront/home/Act5AtelierClose';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HomepageStory() {
  const storyRootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = storyRootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const conditions = context.conditions ?? {};
          const isDesktop = Boolean(conditions.isDesktop);
          const reduceMotion = Boolean(conditions.reduceMotion);

          if (reduceMotion) {
            return;
          }

          // 1. Signature Move: The Loom Thread Seam
          const thread = root.querySelector('.nm-loom-thread');
          if (thread) {
            gsap.fromTo(
              thread,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: root,
                  start: 'top top',
                  end: 'bottom bottom',
                  scrub: true,
                },
              }
            );
          }

          // Horizontal chapter boundary seams
          const hSeams = gsap.utils.toArray<HTMLElement>('.nm-loom-seam-h', root);
          for (const seam of hSeams) {
            gsap.fromTo(
              seam,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.75,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: seam,
                  start: 'top 90%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }

          // 2. Act 1: Hero Dimensional Scrub
          const heroPlate = root.querySelector('.nm-hero-plate');
          if (heroPlate) {
            if (isDesktop) {
              gsap.fromTo(
                heroPlate,
                { scale: 1.04 },
                {
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: heroPlate,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            } else {
              gsap.to(heroPlate, {
                yPercent: -5,
                ease: 'none',
                scrollTrigger: {
                  trigger: heroPlate,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              });
            }
          }

          const heroFabric = root.querySelector('.nm-hero-fabric');
          if (heroFabric && isDesktop) {
            gsap.to(heroFabric, {
              yPercent: -16,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: '450 top',
                scrub: true,
              },
            });
          }

          // 3. Act 2: Split Provenance Clip-Reveal (toggleActions, never combined with scrub)
          const provenanceReveal = root.querySelector('.nm-provenance-reveal');
          if (provenanceReveal) {
            gsap.fromTo(
              provenanceReveal,
              { clipPath: 'inset(12% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: provenanceReveal,
                  start: 'top 82%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }

          // 4. Act 3: Desktop-Only Pinned Horizontal Peak (containerAnimation + ease: "none")
          if (isDesktop) {
            const section = root.querySelector<HTMLElement>('.nm-act3-section');
            const track = root.querySelector<HTMLElement>('.nm-act3-track');
            const counter = root.querySelector<HTMLElement>('.nm-act3-counter');

            if (section && track) {
              const getDistance = () =>
                Math.max(0, track.scrollWidth - window.innerWidth + 56);

              const scrollTween = gsap.to(track, {
                x: () => -getDistance(),
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  pin: true,
                  scrub: 1,
                  start: 'top top',
                  end: () => `+=${Math.max(400, getDistance())}`,
                  invalidateOnRefresh: true,
                },
              });

              if (counter) {
                gsap.to(counter, {
                  x: -48,
                  ease: 'none',
                  scrollTrigger: {
                    containerAnimation: scrollTween,
                    trigger: track,
                    start: 'left right',
                    end: 'right left',
                    scrub: true,
                  },
                });
              }
            }
          }

          // 5. Act 4: Asymmetric Lookbook Plates Stagger
          const act4Cards = gsap.utils.toArray<HTMLElement>('.nm-act4-card', root);
          if (act4Cards.length > 0) {
            gsap.fromTo(
              act4Cards,
              { y: 28, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                stagger: 0.16,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: act4Cards[0],
                  start: 'top 84%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }
        }
      );

      if (typeof document !== 'undefined' && document.fonts) {
        void document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    },
    { scope: storyRootRef }
  );

  return (
    <div ref={storyRootRef} className="relative">
      {/* Desktop Vertical Loom Thread Seam */}
      <div
        aria-hidden="true"
        className="nm-loom-thread hidden lg:block absolute left-5 xl:left-8 top-0 bottom-0 w-px bg-control/45 origin-top pointer-events-none z-20"
      />
      <Act1Presence />
      <Act2Provenance />
      <Act3CollectionPeak />
      <Act4Silhouettes />
      <Act5AtelierClose />
    </div>
  );
}
