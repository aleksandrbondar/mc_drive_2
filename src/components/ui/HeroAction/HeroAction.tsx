'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import styles from './HeroAction.module.css';
import { gsap } from '@/lib/gsap';

const LANGUAGES = ['Німецьку', 'Англійську', 'Польську'] as const;

const ANIMATION_CONFIG = {
  duration: 1,
  ease: 'power4.inOut',
  delay: 3,
} as const;

interface HeroActionProps {
  className?: string;
  prefixText?: string;
  suffixText?: string;
  words?: readonly string[];
}

export function HeroAction({
  className,
  prefixText = 'Вчи',
  suffixText = 'з нами!',
  words = LANGUAGES,
}: HeroActionProps) {
  const animatedTextRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLParagraphElement>(null);

  const animatedWords = [...words, words[0]];
  const ariaLabel = `${prefixText} ${words.join(', ')} ${suffixText}`;

  useGSAP(
    () => {
      if (!animatedTextRef.current) return;

      const container = animatedTextRef.current;
      const totalWords = animatedWords.length;
      const stepPercent = 100 / totalWords;

      gsap.set(container, { yPercent: 0 });

      const timeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 0,
      });

      words.forEach((_, index) => {
        timeline.to(
          container,
          {
            yPercent: -(index + 1) * stepPercent,
            duration: ANIMATION_CONFIG.duration,
            ease: ANIMATION_CONFIG.ease,
          },
          `+=${ANIMATION_CONFIG.delay}`
        );
      });

      return () => {
        timeline.kill();
      };
    },
    { scope: containerRef, dependencies: [words] }
  );

  return (
    <p
      ref={containerRef}
      className={className ? `${styles.heroAction} ${className}` : styles.heroAction}
      aria-label={ariaLabel}
    >
      <span className={styles.staticWord} aria-hidden="true">
        {prefixText}
      </span>
      <span className={styles.animatedWrapper} aria-hidden="true">
        <span ref={animatedTextRef} className={styles.animatedText}>
          {animatedWords.map((lang, index) => (
            <span key={`${lang}-${index}`} className={styles.animatedWord}>
              {lang}
            </span>
          ))}
        </span>
      </span>
      <span className={styles.staticWord} aria-hidden="true">
        {suffixText}
      </span>
    </p>
  );
}