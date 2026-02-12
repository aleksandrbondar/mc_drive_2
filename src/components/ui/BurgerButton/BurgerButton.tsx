'use client';

import { useNavbarStore } from '@/store/navbarStore';
import styles from './BurgerButton.module.css';
import { ComponentProps } from 'react';

interface BurgerButtonProps extends ComponentProps<'button'> {
  props?: React.ButtonHTMLAttributes<HTMLButtonElement>;
}

export function BurgerButton({ ...props }: BurgerButtonProps) {
  const { isOpen, toggle } = useNavbarStore();
  return (
    <button
      role="button"
      className={styles.burger}
      title={isOpen ? 'Закрити меню' : 'Відкрити меню'}
      aria-label={isOpen ? 'Закрити меню' : 'Відкрити меню'}
      aria-expanded={isOpen}
      data-open={isOpen}
      onClick={() => toggle()}
      {...props}
    >
      <span className={styles.burgerLine}></span>
      <span className={styles.burgerLine}></span>
      <span className={styles.burgerLine}></span>
    </button>
  );
}
