import { ComponentProps } from 'react';
import styles from './HeroBrandName.module.css';
import { clsx } from 'clsx';
import { Space } from '../Space';

export function HeroBrandNameRoot({ children, className, ...props }: ComponentProps<'p'>) {
  return (
    <p className={clsx(styles.brandName, className)} {...props} role="text">
      {children}
    </p>
  );
}

export function HeroBrandNameAccent({ children, className, ...props }: ComponentProps<'span'>) {
  return (
    <>
      <Space />
      <span className={clsx(styles.accent, className)} {...props}>
        {children}
      </span>
    </>
  );
}