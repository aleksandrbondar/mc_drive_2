import { gsap } from '@/lib/gsap';
import { ANIMATION_VARIANTS, SCROLL_ANIMATION_DEFAULTS, DEFAULT_ORDER } from '@/config/scrollAnimation';
import type { ElementAnimationConfig } from '@/types/gsap.types';

// ─── Parsing combined data-animate ─────────────────────────────────────

/**
 * Parses the `data-animate` string and merges the from/to objects of all specified variants.
 *
 * Merge rules:
 * - Each subsequent variant overwrites the common keys of the previous one.
 * - If no variant specifies `opacity`, it is added implicitly (0 → 1),
 *   so a combination like `"scale-up rotate-cw"` also appears smoothly.
 *
 * @example
 * parseAnimateAttribute('fade-down scale-up')
 * // → { from: { y: -80, opacity: 0, scale: 0.8 }, to: { y: 0, opacity: 1, scale: 1 } }
 */
export function parseAnimateAttribute(raw: string): {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
} {
  const names = raw.trim().split(/\s+/);
  const from: gsap.TweenVars = {};
  const to: gsap.TweenVars = {};
  let hasOpacity = false;

  for (const name of names) {
    const variant = ANIMATION_VARIANTS[name];
    if (!variant) continue;

    Object.assign(from, variant.from);
    Object.assign(to, variant.to);

    if (variant.from.opacity !== undefined) {
      hasOpacity = true;
    }
  }

  // Implicit fade for combinations without opacity
  if (!hasOpacity && names.length > 0) {
    from.opacity = 0;
    to.opacity = 1;
  }

  return { from, to };
}

// ─── Reverse for onEnterBack ────────────────────────────────────────────────

/**
 * Inverts the sign of numeric from-values for reverse animation (scrolling up).
 *
 * @example
 * buildReverseFrom({ y: 80, opacity: 0 })
 * // → { y: -80, opacity: 0 }
 */
export function buildReverseFrom(from: gsap.TweenVars): gsap.TweenVars {
  const reversed: gsap.TweenVars = { ...from };

  if (typeof reversed.y === 'number') reversed.y = -reversed.y;
  if (typeof reversed.x === 'number') reversed.x = -reversed.x;
  if (typeof reversed.rotation === 'number') reversed.rotation = -reversed.rotation;

  return reversed;
}

// ─── Reading config from DOM element ──────────────────────────────────────

/**
 * Reads the data attributes of an element and returns the full animation config.
 *
 * Supported attributes:
 * - `data-animate`          — variants separated by space
 * - `data-animate-order`    — order in batch (0 = first)
 * - `data-animate-delay`    — additional delay (seconds)
 * - `data-animate-duration` — custom duration (seconds)
 * - `data-animate-ease`     — кастомний easing
 */
export function getElementConfig(el: HTMLElement): ElementAnimationConfig {
  const raw = el.dataset.animate ?? 'fade-up';
  const orderRaw = parseInt(el.dataset.animateOrder ?? '', 10);
  const delay = parseFloat(el.dataset.animateDelay ?? '0');
  const duration = parseFloat(
    el.dataset.animateDuration ?? String(SCROLL_ANIMATION_DEFAULTS.duration),
  );
  const ease = el.dataset.animateEase ?? SCROLL_ANIMATION_DEFAULTS.ease;

  const { from, to } = parseAnimateAttribute(raw);

  return {
    from,
    to,
    order: Number.isFinite(orderRaw) ? orderRaw : DEFAULT_ORDER,
    delay,
    duration,
    ease,
  };
}

// ─── Sorting batch by order ──────────────────────────────────────────────

/**
 * Sorts a batch of elements by `data-animate-order`.
 * Elements without an order (Infinity) go last, preserving DOM order among themselves.
 */
export function sortBatchByOrder(batch: Element[]): HTMLElement[] {
  return (batch as HTMLElement[]).slice().sort((a, b) => {
    const orderA = parseInt(a.dataset.animateOrder ?? '', 10);
    const orderB = parseInt(b.dataset.animateOrder ?? '', 10);

    const oA = Number.isFinite(orderA) ? orderA : DEFAULT_ORDER;
    const oB = Number.isFinite(orderB) ? orderB : DEFAULT_ORDER;

    return oA - oB;
  });
}

// ─── Clearing inline styles ────────────────────────────────────────────────

/**
 * Clears GSAP inline styles after animation completion,
 * to avoid blocking CSS hover effects and transitions.
 */
export function clearGsapStyles(el: HTMLElement): void {
  gsap.set(el, { clearProps: 'transform,filter' });
}