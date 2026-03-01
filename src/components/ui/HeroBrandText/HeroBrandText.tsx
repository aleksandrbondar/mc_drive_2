import { ComponentProps } from 'react';
import styles from './HeroBrandText.module.css';




export function HeroBrandText({ children, ...props }: ComponentProps<'p'>) {
  return (
    <p className={styles.container} {...props} role="text">
      {children}
    </p>
  );
}