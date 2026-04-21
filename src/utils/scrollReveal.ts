import type { ANIMATION_VARIANTS } from '@/config/scrollAnimation';

type AnimationVariant = keyof typeof ANIMATION_VARIANTS;

interface ScrollRevealOptions {
  delay?: number;
  duration?: number;
  ease?: string;
}

export function scrollReveal(
  variant: AnimationVariant | AnimationVariant[],
  options?: ScrollRevealOptions,
) {
  const animate = Array.isArray(variant) ? variant.join(' ') : variant;
  return {
    'data-animate': animate,
    ...(options?.delay != null && { 'data-animate-delay': String(options.delay) }),
    ...(options?.duration != null && { 'data-animate-duration': String(options.duration) }),
    ...(options?.ease != null && { 'data-animate-ease': options.ease }),
  };
}
