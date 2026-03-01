'use client';

import { useRef, createContext, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib';
import { SCROLL_ANIMATION_DEFAULTS, FADE_OUT_CONFIG } from '@/config/scrollAnimation';
import {
  getElementConfig,
  sortBatchByOrder,
  buildReverseFrom,
  clearGsapStyles,
} from '@/utils/scrollAnimation';
import type { AnimationDirection } from '@/types/gsap.types';

// ─── Context ────────────────────────────────────────────────────────────────

interface ScrollAnimationContextValue {
  /** Recalculating ScrollTrigger (after DOM changes, image loading, etc.). */
  refresh: () => void;
}

export const ScrollAnimationContext = createContext<ScrollAnimationContextValue>({
  refresh: () => { },
});

// ─── Provider ───────────────────────────────────────────────────────────────

interface ScrollAnimationProviderProps {
  children: React.ReactNode;
}

export function ScrollAnimationProvider({ children }: ScrollAnimationProviderProps) {
  const wrapper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapper.current) return;

      const allElements = wrapper.current.querySelectorAll<HTMLElement>('[data-animate]');
      if (allElements.length === 0) return;

      const elementsArray = Array.from(allElements);

      // ── Initial styles ─────────────────────────────────────────────────
      for (const el of elementsArray) {
        const { from } = getElementConfig(el);
        gsap.set(el, from);
      }

      // ── Batch animation ──────────────────────────────────────────────────
      const animateBatch = (batch: Element[], direction: AnimationDirection) => {
        const sorted = sortBatchByOrder(batch);

        sorted.forEach((el, sortedIndex) => {
          const config = getElementConfig(el);
          const fromVars =
            direction === 'enter' ? config.from : buildReverseFrom(config.from);

          gsap.fromTo(el, fromVars, {
            ...config.to,
            duration: config.duration,
            delay: sortedIndex * SCROLL_ANIMATION_DEFAULTS.baseStagger + config.delay,
            ease: config.ease,
            overwrite: 'auto',
            onComplete: () => clearGsapStyles(el),
          });
        });
      };

      ScrollTrigger.batch(elementsArray, {
        onEnter: (batch) => animateBatch(batch, 'enter'),
        onLeave: (batch) => gsap.to(batch, FADE_OUT_CONFIG),
        onEnterBack: (batch) => animateBatch(batch, 'enterBack'),
        onLeaveBack: (batch) => gsap.to(batch, FADE_OUT_CONFIG),
        start: SCROLL_ANIMATION_DEFAULTS.start,
        end: SCROLL_ANIMATION_DEFAULTS.end,
        interval: SCROLL_ANIMATION_DEFAULTS.interval,
      });

      // Elements already visible on load
      ScrollTrigger.refresh();

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: wrapper },
  );

  const refresh = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <ScrollAnimationContext.Provider value={{ refresh }}>
      <main ref={wrapper} role="main" aria-label="Основний контент сторінки">
        {children}
      </main>
    </ScrollAnimationContext.Provider>
  );
}