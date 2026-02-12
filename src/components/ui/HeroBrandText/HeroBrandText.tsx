import { ComponentProps } from 'react';
import styles from './HeroBrandText.module.css';
import { BRAND_TEXT } from '@/config/home.config';



export function HeroBrandText({ ...props }: ComponentProps<'p'>) {
  return (
    <p className={styles.container} {...props} role="text">
      {BRAND_TEXT.primary}
      {`\u00A0`}
      <span className={styles.accent}>{BRAND_TEXT.accent}</span>
    </p>
  );
}