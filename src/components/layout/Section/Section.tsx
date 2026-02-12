'use client';

import { ComponentProps } from 'react';
import styles from './Section.module.css';
import { useScrollAnimation } from '@/hooks';

interface SectionProps extends ComponentProps<'section'> {
  children: React.ReactNode;
  dataGsapId: string;
  className?: string;
}

export function Section({ children, dataGsapId, className, ...props }: SectionProps) {

  const container = useScrollAnimation(dataGsapId);
  return (
    <section
      className={`${styles.section} ${className ?? ''}`}
      ref={container}
      role="region"
      {...props}
    >
      {children}
    </section>
  );
}