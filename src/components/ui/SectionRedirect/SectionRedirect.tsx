import styles from './SectionRedirect.module.css';
import { ComponentProps } from 'react';
import clsx from 'clsx';

export function SectionRedirect({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={clsx(styles.container, className)} {...props}>
      {children}
    </div>
  );
}
