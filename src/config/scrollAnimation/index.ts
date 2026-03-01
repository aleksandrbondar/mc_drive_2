import type { AnimationVariant } from '@/types/gsap.types';

export const SCROLL_ANIMATION_DEFAULTS = {
  duration: 0.6,
  baseStagger: 0.15,
  ease: 'power2.out',
  start: 'top 85%',
  end: 'bottom 0%',
  interval: 0.1,
} as const;

export const FADE_OUT_CONFIG = {
  opacity: 0,
  duration: 0.2,
  overwrite: 'auto' as const,
} as const;

/**
 * Order by default, if data-animate-order is not specified.
 * Infinity — so that such elements go last.
 */
export const DEFAULT_ORDER = Infinity;

/**
 * Atomic animation variants.
 *
 * Each describes only its own "axis" — when combined (e.g., "fade-down scale-up")
 * their from/to objects are merged.
 *
 * ⚠️ If you add a new variant without opacity —
 * the parseAnimateAttribute() utility will automatically add fade (opacity: 0 → 1).
 */
export const ANIMATION_VARIANTS: Record<string, AnimationVariant> = {
  // ── Directions ────────────────────────────────────────────
  'fade-up': {
    from: { y: 80 },
    to: { y: 0 },
  },
  'fade-down': {
    from: { y: -80 },
    to: { y: 0 },
  },
  'fade-left': {
    from: { x: -80 },
    to: { x: 0 },
  },
  'fade-right': {
    from: { x: 80 },
    to: { x: 0 },
  },
  'fade-in': {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  'fade-out': {
    from: { opacity: 1 },
    to: { opacity: 0 },
  },

  // ── Scale ─────────────────────────────────────────────
  'scale-up': {
    from: { scale: 0.8 },
    to: { scale: 1 },
  },
  'scale-down': {
    from: { scale: 1.2 },
    to: { scale: 1 },
  },

  // ── Rotate ───────────────────────────────────────────
  'rotate-cw': {
    from: { rotation: -15 },
    to: { rotation: 0 },
  },
  'rotate-ccw': {
    from: { rotation: 15 },
    to: { rotation: 0 },
  },

  // ── Filters ─────────────────────────────────────────────
  'blur-in': {
    from: { filter: 'blur(8px)' },
    to: { filter: 'blur(0px)' },
  },
} as const;