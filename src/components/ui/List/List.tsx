import { ComponentProps } from 'react';
import styles from './List.module.css'

interface ListProps extends ComponentProps<'ul'> {
  className?: string;
}

export function ListRoot({ children, className, ...props }: ListProps) {
  return (
    <ul className={`${styles.list} ${className ?? ''}`} {...props}>
      {children}
    </ul>
  );
}

interface ListItemProps extends ComponentProps<'li'> {
  className?: string;
}

export function ListItem({ children, className, ...props }: ListItemProps) {
  return (
    <li className={`${styles.item} ${className ?? ''}`} {...props}>
      <span className={styles.content}>
        {children}
      </span>
    </li>
  );
}
