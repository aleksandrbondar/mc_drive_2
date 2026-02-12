'use client';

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
  startTrigger: 'top 80%',
  endTrigger: 'bottom 5%',
  duration: 1,
  stagger: 0.3,
  ease: 'power1.inOut',
} as const;

const ANIMATION_FROM = {
  y: 100,
  opacity: 0,
  scale: 0.5,
} as const;

const ANIMATION_TO = {
  y: 0,
  opacity: 1,
  scale: 1,
} as const;

export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  dataGsapId: string = 'default',
  options: UseScrollAnimationOptions = {}
) {
  const container = useRef<T>(null);
  const config = { ...DEFAULT_OPTIONS, ...options };

  useGSAP(() => {
    if (!container.current || !config.enabled) return;

    const elements = container.current.querySelectorAll<HTMLElement>(
      `[data-gsap-id="${dataGsapId}"]`
    );

    const elementsArray = Array.from(elements);

    const animationConfig = {
      ease: config.ease,
      duration: config.duration,
      stagger: config.stagger,
      overwrite: true,
    };

    ScrollTrigger.batch(elementsArray, {
      onEnter: (batch) => {
        gsap.fromTo(batch, ANIMATION_FROM, {
          ...ANIMATION_TO,
          ...animationConfig,
        });
      },

      onLeave: (batch) => {
        gsap.to(batch, {
          ...ANIMATION_FROM,
          ...animationConfig,
        });
      },

      onEnterBack: (batch) => {
        gsap.fromTo(batch, ANIMATION_FROM, {
          ...ANIMATION_TO,
          ...animationConfig,
        });
      },

      onLeaveBack: (batch) => {
        gsap.to(batch, {
          ...ANIMATION_FROM,
          ...animationConfig,
        });
      },

      start: config.startTrigger,
      end: config.endTrigger,
      interval: 0.2,
    });
  }, { scope: container });

  return container;
}