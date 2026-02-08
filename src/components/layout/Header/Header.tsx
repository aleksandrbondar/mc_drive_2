import { BurgerButton, Logo } from '@/components/ui';
import styles from './Header.module.css';
import { Navbar } from '../Navbar';
import { LinkButton } from '@/components/ui';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Logo />
        <Navbar />
        <div className={styles.actions}>
          <LinkButton
            href={{ pathname: '/some-path' }}
            prefetch={false}
            className={styles.personalLink}>
            Особистий кабінет
          </LinkButton>
          <BurgerButton />
        </div>
      </div>
    </header>
  );
}

