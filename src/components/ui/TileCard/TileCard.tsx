import clsx from 'clsx';
import { DynamicIcon } from 'lucide-react/dynamic';
import { ComponentProps } from 'react';
import styles from './TileCard.module.css';

interface TileCardProps extends ComponentProps<'li'> {
  variant?: 'default' | 'accent';
}

export function TileCardRoot({ children, className, variant, style, ...props }: TileCardProps) {
  return (
    <li className={clsx(styles.item, styles[variant ?? 'default'], className)} style={style ?? undefined} {...props}>
      {children}
    </li>
  );
}

export function TileCardIcon({ className, ...props }: ComponentProps<typeof DynamicIcon>) {
  return (
    <DynamicIcon
      className={clsx(styles.icon, className)}
      {...props}
    />
  );
}