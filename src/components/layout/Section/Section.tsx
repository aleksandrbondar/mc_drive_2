'use client';

import styles from './Section.module.css';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectionProps {
  children: React.ReactNode;
  dataGsap?: string;
  ariaLabelBy: string;
}

export function Section({ children, dataGsap, ariaLabelBy }: SectionProps) {
  const container = useRef<HTMLElement>(null);

  const ANIMATION_CONFIG = {
    ease: 'power1.inOut',
    duration: 0.5,
    delay: 0.5,
    stagger: 0.3
  } as const;

  useGSAP(() => {
    if (!container.current || !dataGsap) return;

    const tl = gsap.timeline({
      defaults: {
        ease: ANIMATION_CONFIG.ease,
        duration: ANIMATION_CONFIG.duration,
        stagger: ANIMATION_CONFIG.stagger,
        delay: ANIMATION_CONFIG.delay
      },
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
        end: "bottom 20%",
        toggleActions: "play reverse play reverse",
        markers: process.env.NODE_ENV === 'development',
      }
    });

    tl.fromTo(
      `[data-gsap=${dataGsap}]`,
      {
        y: 50,
        opacity: 0,
        scale: 0.8,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
      }
    );
  }, { scope: container });

  return (
    <section
      ref={container}
      aria-labelledby={ariaLabelBy}
      className={styles.section}
      role="region"
    >
      {children}
    </section>
  );
}