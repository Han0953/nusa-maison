'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Act1Presence } from '@/components/storefront/home/Act1Presence';
import { Act2Provenance } from '@/components/storefront/home/Act2Provenance';
import { Act2bTailoringCraft } from '@/components/storefront/home/Act2bTailoringCraft';
import { Act3CollectionPeak } from '@/components/storefront/home/Act3CollectionPeak';
import { Act4Silhouettes } from '@/components/storefront/home/Act4Silhouettes';
import { Act5AtelierClose } from '@/components/storefront/home/Act5AtelierClose';
import { Act6AtelierMap3D } from '@/components/storefront/home/Act6AtelierMap3D';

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

          // 1. Hero Entrance Choreography (synchronized cleanly with lifting intro curtain, zero pre-flash)
          const introAttr = document.documentElement.getAttribute('data-intro');
          const introActive = introAttr === 'active' || introAttr === 'lifting';
          const heroTargets = gsap.utils.toArray<HTMLElement>(
            '.nm-hero-eyebrow, .nm-hero-title, .nm-hero-sub, .nm-hero-actions',
            root
          );

          let heroPlayed = false;
          const revealHeroTargets = () => {
            if (heroPlayed || heroTargets.length === 0) return;
            heroPlayed = true;
            gsap.to(heroTargets, {
              y: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
          };

          let cleanupIntroListener: (() => void) | undefined;
          if (introActive) {
            if (heroTargets.length > 0) {
              gsap.set(heroTargets, { y: 22, opacity: 0 });
            }
            const onIntroLift = () => {
              revealHeroTargets();
            };
            const onIntroComplete = () => {
              revealHeroTargets();
              ScrollTrigger.refresh();
            };
            window.addEventListener('nusa:intro-lift', onIntroLift, { once: true });
            window.addEventListener('nusa:intro-complete', onIntroComplete, { once: true });
            cleanupIntroListener = () => {
              window.removeEventListener('nusa:intro-lift', onIntroLift);
              window.removeEventListener('nusa:intro-complete', onIntroComplete);
            };
          } else if (heroTargets.length > 0) {
            gsap.fromTo(
              heroTargets,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.92,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          }

          // 2. Signature Move: The Loom Thread Seam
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

          // Horizontal section boundary seams
          const hSeams = gsap.utils.toArray<HTMLElement>('.nm-loom-seam-h', root);
          for (const seam of hSeams) {
            gsap.fromTo(
              seam,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.05,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: seam,
                  start: 'top 90%',
                  toggleActions: 'play none none none',
                },
              }
            );
          }

          // 3. Hero Dimensional Scrub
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
                end: '480 top',
                scrub: true,
              },
            });
          }

          // 4. Three-Stage Provenance Clip-Reveal & Settle
          const provenancePlates = gsap.utils.toArray<HTMLElement>('.nm-provenance-reveal', root);
          for (const plate of provenancePlates) {
            gsap.from(plate, {
              clipPath: 'inset(10% 0% 0% 0%)',
              opacity: 0.78,
              duration: 1.15,
              ease: 'power3.out',
              clearProps: 'clipPath,opacity',
              scrollTrigger: {
                trigger: plate,
                start: 'top 86%',
                toggleActions: 'play none none none',
              },
            });
          }

          // 5. Tailoring Craft Section Reveal
          const craftReveal = root.querySelector('.nm-craft-reveal');
          if (craftReveal) {
            gsap.from(craftReveal, {
              clipPath: 'inset(8% 0% 0% 0%)',
              duration: 1.1,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: craftReveal,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            });
          }
          const craftCopy = root.querySelector('.nm-craft-copy');
          if (craftCopy) {
            gsap.from(craftCopy, {
              y: 26,
              opacity: 0,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: craftCopy,
                start: 'top 86%',
                toggleActions: 'play none none none',
              },
            });
          }

          // 6. Desktop-Only Pinned Horizontal Showcase + Scrubbed Soga Bar
          if (isDesktop) {
            const section = root.querySelector<HTMLElement>('.nm-act3-section');
            const track = root.querySelector<HTMLElement>('.nm-act3-track');
            const counter = root.querySelector<HTMLElement>('.nm-act3-counter');
            const progress = root.querySelector<HTMLElement>('.nm-act3-progress');

            if (section && track) {
              const getDistance = () =>
                Math.max(0, track.scrollWidth - window.innerWidth + 56);

              const scrollTween = gsap.to(track, {
                x: () => -getDistance(),
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  pin: true,
                  scrub: 1.35,
                  start: 'top top',
                  end: () => `+=${Math.max(480, getDistance())}`,
                  invalidateOnRefresh: true,
                },
              });

              if (counter) {
                gsap.to(counter, {
                  x: -24,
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

              if (progress) {
                gsap.fromTo(
                  progress,
                  { scaleX: 0 },
                  {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: section,
                      start: 'top top',
                      end: () => `+=${Math.max(480, getDistance())}`,
                      scrub: true,
                    },
                  }
                );
              }
            }
          }

          // 7. Lookbook Plates Stagger
          const act4Cards = gsap.utils.toArray<HTMLElement>('.nm-act4-card', root);
          if (act4Cards.length > 0) {
            gsap.from(act4Cards, {
              y: 28,
              opacity: 0,
              duration: 1.0,
              stagger: 0.16,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: act4Cards[0],
                start: 'top 86%',
                toggleActions: 'play none none none',
              },
            });
          }

          // 8. Atelier Close Reveal
          const act5Plate = root.querySelector('.nm-act5-plate');
          const act5Copy = root.querySelector('.nm-act5-copy');
          if (act5Plate) {
            gsap.from(act5Plate, {
              y: 24,
              opacity: 0,
              duration: 1.0,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: act5Plate,
                start: 'top 86%',
                toggleActions: 'play none none none',
              },
            });
          }
          if (act5Copy) {
            gsap.from(act5Copy, {
              y: 24,
              opacity: 0,
              duration: 1.0,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: act5Copy,
                start: 'top 88%',
                toggleActions: 'play none none none',
              },
            });
          }

          return () => {
            cleanupIntroListener?.();
          };
        }
      );

      if (typeof document !== 'undefined' && document.fonts) {
        void document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }

      const ro =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => {
              ScrollTrigger.refresh();
            })
          : null;
      if (ro) {
        ro.observe(root);
      }

      return () => {
        ro?.disconnect();
      };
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
      <Act2bTailoringCraft />
      <Act3CollectionPeak />
      <Act4Silhouettes />
      <Act5AtelierClose />
      <Act6AtelierMap3D />
    </div>
  );
}
