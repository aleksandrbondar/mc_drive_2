'use client';

import styles from './Section.module.css';
import { useScrollAnimation } from '@/hooks';

interface SectionProps {
  children: React.ReactNode;
  gsapId?: string;
  ariaLabelBy: string;
}

export function Section({ children, gsapId, ariaLabelBy }: SectionProps) {
  const container = useScrollAnimation(gsapId);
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