import { useContext } from 'react';
import { ScrollAnimationContext } from '@/components/providers';

/**
 * Access to ScrollAnimationProvider — allows forcing a ScrollTrigger refresh.
 *
 * @example
 * const { refresh } = useScrollAnimationContext();
 * // After image loading or DOM changes:
 * refresh();
 */
export function useScrollAnimationContext() {
  return useContext(ScrollAnimationContext);
}