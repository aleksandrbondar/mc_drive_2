'use client';

import { useRef, createContext, useCallback, useEffect, useMemo } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { usePathname } from 'next/navigation';
import {
  SCROLL_ANIMATION_DEFAULTS,
  ANIMATION_VARIANTS,
} from '@/config/scrollAnimation';

// ─── Types ──────────────────────────────────────────────────────────────────
// → types/scrollAnimation.ts

interface ElementAnimationConfig {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  delay: number;
  duration: number;
  ease: string;
}

interface ScrollAnimationContextValue {
  /** Refresh ScrollTrigger positions (after DOM changes, image loading, etc.). */
  refresh: () => void;
}

// ─── Utils ──────────────────────────────────────────────────────────────────
// → utils/scrollAnimation.ts

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function parseAnimateAttribute(raw: string): { from: gsap.TweenVars; to: gsap.TweenVars } {
  const from: gsap.TweenVars = {};
  const to: gsap.TweenVars = {};
  let hasOpacity = false;

  for (const name of raw.trim().split(/\s+/)) {
    const variant = ANIMATION_VARIANTS[name as keyof typeof ANIMATION_VARIANTS];
    if (!variant) continue;
    Object.assign(from, variant.from);
    Object.assign(to, variant.to);
    if ('autoAlpha' in variant.from) hasOpacity = true;
  }

  // Implicit fade for variants that don't define autoAlpha
  if (!hasOpacity) { from.autoAlpha = 0; to.autoAlpha = 1; }

  return { from, to };
}

/**
 * Supported data-attributes:
 * - `data-animate`          — variants separated by space (e.g. "fade-up blur-in")
 * - `data-animate-delay`    — extra delay in seconds
 * - `data-animate-duration` — custom duration in seconds
 * - `data-animate-ease`     — custom GSAP easing
 */
function getElementConfig(el: HTMLElement): ElementAnimationConfig {
  const { from, to } = parseAnimateAttribute(el.dataset.animate ?? 'fade-up');
  return {
    from,
    to,
    delay: parseFloat(el.dataset.animateDelay ?? '0'),
    duration: parseFloat(el.dataset.animateDuration ?? String(SCROLL_ANIMATION_DEFAULTS.duration)),
    ease: el.dataset.animateEase ?? SCROLL_ANIMATION_DEFAULTS.ease,
  };
}

// ─── Context ────────────────────────────────────────────────────────────────
// → components/providers/ScrollAnimationContext.ts

const ScrollAnimationContext = createContext<ScrollAnimationContextValue>({
  refresh: () => { },
});

// ─── Provider ───────────────────────────────────────────────────────────────
// → components/providers/ScrollAnimationProvider.tsx
function ScrollAnimationProvider({ children }: { children: React.ReactNode }) {
  const wrapper = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Disable browser scroll restoration so it doesn't fight with our scroll-to-top
  useEffect(() => {
    const prev = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = prev; };
  }, []);

  // Scroll to top on every page navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useGSAP(
    () => {
      if (!wrapper.current) return;

      const elements = Array.from(
        wrapper.current.querySelectorAll<HTMLElement>('[data-animate]'),
      );
      if (elements.length === 0) return;

      const configCache = new WeakMap<HTMLElement, ElementAnimationConfig>();
      for (const el of elements) configCache.set(el, getElementConfig(el));

      const getConfig = (el: HTMLElement) => configCache.get(el)!;

      // If user prefers reduced motion — show everything instantly, skip animations
      if (prefersReducedMotion()) {
        for (const el of elements) {
          gsap.set(el, { ...getConfig(el).to, clearProps: 'transform,filter' });
        }
        return;
      }

      // Set initial hidden state for all elements
      for (const el of elements) gsap.set(el, getConfig(el).from);

      // Track which elements have already animated (once:true)
      // so refreshInit doesn't re-hide them when refresh() is called externally
      const animated = new Set<HTMLElement>();

      // Reset transforms before ScrollTrigger remeasures positions.
      // Only for elements not yet animated — already-visible ones are untouched.
      const onRefreshInit = () => {
        for (const el of elements) {
          if (animated.has(el)) continue;
          gsap.set(el, { ...getConfig(el).to, autoAlpha: 0 });
        }
      };
      ScrollTrigger.addEventListener('refreshInit', onRefreshInit);

      ScrollTrigger.batch(elements, {
        onEnter: (batch) => {
          (batch as HTMLElement[]).forEach((el, index) => {
            const config = getConfig(el);
            gsap.fromTo(el, config.from, {
              ...config.to,
              duration: config.duration,
              delay: index * SCROLL_ANIMATION_DEFAULTS.stagger + config.delay,
              ease: config.ease,
              overwrite: 'auto',
              onComplete: () => {
                gsap.set(el, { clearProps: 'transform,filter' });
                animated.add(el);
              },
            });
          });
        },
        start: SCROLL_ANIMATION_DEFAULTS.start,
        interval: SCROLL_ANIMATION_DEFAULTS.interval,
        once: true,
      });

      ScrollTrigger.refresh();

      return () => ScrollTrigger.removeEventListener('refreshInit', onRefreshInit);
    },
    {
      scope: wrapper,
      dependencies: [pathname],
      revertOnUpdate: true,
    },
  );

  const refresh = useCallback(() => ScrollTrigger.refresh(), []);
  const contextValue = useMemo(() => ({ refresh }), [refresh]);

  return (
    <ScrollAnimationContext.Provider value={contextValue}>
      <main ref={wrapper} aria-label="Основний контент сторінки">
        {children}
      </main>
    </ScrollAnimationContext.Provider>
  );
}

export { ScrollAnimationProvider, ScrollAnimationContext };