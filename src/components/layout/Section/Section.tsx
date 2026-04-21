import { ComponentProps } from 'react';
import styles from './Section.module.css';

export function Section({ children, className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={`${styles.section} ${className ?? ''}`}
      role="region"
      {...props}
    >
      {children}
    </section>
  );
}