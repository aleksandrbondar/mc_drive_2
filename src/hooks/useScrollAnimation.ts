import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

interface UseScrollAnimationOptions {
  enabled?: boolean;
  startTrigger?: string;
  endTrigger?: string;
  duration?: number;
  stagger?: number;
  ease?: string;
}

const DEFAULT_OPTIONS = {
  enabled: true,
  startTrigger: 'top 85%',
  endTrigger: 'bottom 0%',
  duration: 0.5,
  stagger: 0.3,
  ease: 'power1.inOut',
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

function sanitizeSelector(id: string): string {
  return CSS.escape(id);
}

export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  dataGsapId: string = 'default',
  options: UseScrollAnimationOptions = {}
) {
  const container = useRef<T>(null);
  const config = { ...DEFAULT_OPTIONS, ...options };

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
        });
      },

      onLeave: (batch) => {
        gsap.set(batch, HIDDEN_ABOVE);
      },

      onEnterBack: (batch) => {
        gsap.fromTo(batch, HIDDEN_ABOVE, {
          ...VISIBLE,
          ...animationConfig,
        });
      },

      onLeaveBack: (batch) => {
        gsap.set(batch, HIDDEN_BELOW);
      },

      start: config.startTrigger,
      end: config.endTrigger,
      interval: 0.3,
      fastScrollEnd: true,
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