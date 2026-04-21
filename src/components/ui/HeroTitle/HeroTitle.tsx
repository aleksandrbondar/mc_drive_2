import { ComponentProps } from 'react';
import styles from './HeroTitle.module.css';

interface HeroTitleProps extends ComponentProps<'p'> {
  children: React.ReactNode;
  className?: string;
}

export function HeroTitle({ children, className, ...props }: HeroTitleProps) {
  return (
    <p className={`${styles.title} ${className ?? ''}`} {...props}>
      {children}
    </p>
  );
}