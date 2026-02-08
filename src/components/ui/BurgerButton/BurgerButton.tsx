'use client';

import { useNavbarStore } from '@/store/navbarStore';
import styles from './BurgerButton.module.css';

export function BurgerButton() {
  const { isOpen, toggle } = useNavbarStore();
  return (
    <button
      className={styles.burger}
      title={isOpen ? 'Закрити меню' : 'Відкрити меню'}
      aria-label={isOpen ? 'Закрити меню' : 'Відкрити меню'}
      aria-expanded={isOpen}
      onClick={() => toggle()}
      data-open={isOpen}
    >
      <span className={styles.burgerLine}></span>
      <span className={styles.burgerLine}></span>
      <span className={styles.burgerLine}></span>
    </button>
  );
}
