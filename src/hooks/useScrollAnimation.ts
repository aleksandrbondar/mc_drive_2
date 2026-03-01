import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib';

interface UseScrollAnimationOptions {
  enabled?: boolean;
  startTrigger?: string;
  endTrigger?: string;
  duration?: number;
  stagger?: number;
  ease?: string;
}

const FADEIN_OPTIONS = {
  enabled: true,
  startTrigger: 'top 100%',
  endTrigger: 'bottom 0%',
  duration: 0.5,
  stagger: 0.3,
  ease: 'power1.inOut',
  fastScrollEnd: true,
} as const;

const FADEOUT_OPTIONS = {
  duration: 0.2,
  ease: 'back.in',
} as const;

const HIDDEN_BELOW = {
  y: 100,
  opacity: 0,
} as const;

const HIDDEN_ABOVE = {
  y: -100,
  opacity: 0,
} as const;

const VISIBLE = {
  y: 0,
  opacity: 1,
} as const;

const HIDE = {
  opacity: 0,
} as const;

function sanitizeSelector(id: string): string {
  return CSS.escape(id);
}

/**
 * Очищає всі інлайнові стилі GSAP з елементів після завершення анімації,
 * щоб не блокувати CSS hover-ефекти.
 */
function clearGsapStyles(targets: Element | Element[]) {
  gsap.set(targets, { clearProps: 'transform, x, y, scale' });
}

export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  dataGsapId: string = 'default',
  options: UseScrollAnimationOptions = {}
) {
  const container = useRef<T>(null);
  const config = { ...FADEIN_OPTIONS, ...options };

  useGSAP(() => {
    if (!container.current || !config.enabled) return;

    const safeId = sanitizeSelector(dataGsapId);
    const elements = container.current.querySelectorAll<HTMLElement>(
      `[data-gsap-id="${safeId}"]`
    );

    const elementsArray = Array.from(elements);
    if (elementsArray.length === 0) return;

    const animationConfig = {
      ease: config.ease,
      duration: config.duration,
      stagger: config.stagger,
      overwrite: 'auto' as const,
    };

    gsap.set(elementsArray, HIDDEN_BELOW);

    ScrollTrigger.batch(elementsArray, {
      onEnter: (batch) => {
        gsap.fromTo(batch, HIDDEN_BELOW, {
          ...VISIBLE,
          ...animationConfig,
          onComplete: () => clearGsapStyles(batch),
        });
      },

      onLeave: (batch) => {
        gsap.to(batch, {
          ...HIDE,
          ...FADEOUT_OPTIONS,
        });
      },

      onEnterBack: (batch) => {
        gsap.fromTo(batch, HIDDEN_ABOVE, {
          ...VISIBLE,
          ...animationConfig,
          onComplete: () => clearGsapStyles(batch),
        });
      },

      onLeaveBack: (batch) => {
        gsap.to(batch, {
          ...HIDE,
          ...FADEOUT_OPTIONS,
        });
      },

      start: config.startTrigger,
      end: config.endTrigger,
      interval: 0.3,
    });

    return () => {
      ScrollTrigger.getAll()
        .filter((trigger) =>
          elementsArray.some((el) => trigger.trigger === el)
        )
        .forEach((trigger) => trigger.kill());
    };
  }, { scope: container, dependencies: [dataGsapId, config.enabled] });

  return container;
}