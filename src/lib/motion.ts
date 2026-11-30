import type { Transition, Variants } from 'motion/react';

export const EASE_OUT_EDITORIAL: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT_ATELIER: [number, number, number, number] = [0.77, 0, 0.175, 1];
export const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const DURATIONS = {
  press: 0.16,
  hover: 0.34,
  modal: 0.44,
  accordion: 0.44,
  swap: 0.5,
  drawer: 0.58,
  theme: 0.52,
  page: 0.56,
  reveal: 0.9,
  reducedFade: 0.15,
} as const;

export const SPRING_BADGE: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

export const SPRING_PILL: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 1,
};

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 280,
  damping: 24,
  mass: 0.9,
};

export const ERROR_SHAKE_KEYFRAMES = [0, -6, 6, -4, 4, 0];

export function drawerPanelVariants(
  side: 'left' | 'right' | 'bottom',
  reducedMotion: boolean
): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: { duration: DURATIONS.reducedFade, ease: 'easeOut' },
      },
      exit: {
        opacity: 0,
        transition: { duration: DURATIONS.reducedFade, ease: 'easeOut' },
      },
    };
  }

  const closedTransform =
    side === 'left'
      ? 'translateX(-100%)'
      : side === 'right'
        ? 'translateX(100%)'
        : 'translateY(100%)';

  const openTransform = side === 'bottom' ? 'translateY(0%)' : 'translateX(0%)';

  return {
    initial: { transform: closedTransform },
    animate: {
      transform: openTransform,
      transition: { duration: DURATIONS.drawer, ease: EASE_DRAWER },
    },
    exit: {
      transform: closedTransform,
      transition: { duration: 0.42, ease: EASE_DRAWER },
    },
  };
}

export function modalPanelVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: { duration: DURATIONS.reducedFade, ease: 'easeOut' },
      },
      exit: {
        opacity: 0,
        transition: { duration: DURATIONS.reducedFade, ease: 'easeOut' },
      },
    };
  }

  return {
    initial: { opacity: 0, transform: 'scale(0.96)' },
    animate: {
      opacity: 1,
      transform: 'scale(1)',
      transition: { duration: DURATIONS.modal, ease: EASE_OUT_EDITORIAL },
    },
    exit: {
      opacity: 0,
      transform: 'scale(0.96)',
      transition: { duration: 0.3, ease: EASE_OUT_EDITORIAL },
    },
  };
}

export const BACKDROP_VARIANTS: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.36, ease: EASE_OUT_EDITORIAL },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_OUT_EDITORIAL },
  },
};

export function selectMenuVariants(openUpward: boolean, reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: { duration: DURATIONS.reducedFade, ease: 'easeOut' },
      },
      exit: {
        opacity: 0,
        transition: { duration: 0.12, ease: 'easeOut' },
      },
    };
  }

  const offset = openUpward ? 8 : -8;
  return {
    initial: { opacity: 0, transform: `translateY(${offset}px) scaleY(0.95)` },
    animate: {
      opacity: 1,
      transform: 'translateY(0px) scaleY(1)',
      transition: { duration: 0.28, ease: EASE_OUT_EDITORIAL },
    },
    exit: {
      opacity: 0,
      transform: `translateY(${offset}px) scaleY(0.95)`,
      transition: { duration: 0.2, ease: EASE_OUT_EDITORIAL },
    },
  };
}

export function pageEnterVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 0.9 },
      animate: { opacity: 1, transition: { duration: DURATIONS.reducedFade } },
    };
  }
  return {
    initial: { opacity: 0.25, transform: 'translateY(14px)' },
    animate: {
      opacity: 1,
      transform: 'translateY(0px)',
      transition: { duration: DURATIONS.page, ease: EASE_OUT_EDITORIAL },
    },
  };
}

export function sectionRevealProps(reducedMotion: boolean, delay = 0) {
  if (reducedMotion) {
    return {};
  }
  return {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 as const },
    transition: { duration: DURATIONS.reveal, delay, ease: EASE_OUT_EDITORIAL },
  };
}
