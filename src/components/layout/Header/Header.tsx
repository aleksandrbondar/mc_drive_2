import { BurgerButton, Logo } from '@/components/ui';
import styles from './Header.module.css';
import { Navbar } from '../Navbar';
import { LinkButton } from '@/components/ui';
import { ExternalLink } from 'lucide-react';
import { ACCENT_NAV_LINK } from '@/config/public';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Logo />
        <Navbar />
        <div className={styles.actions}>
          <LinkButton
            shadow
            role="link"
            href={{ pathname: ACCENT_NAV_LINK.url }}
            className={styles.accentLink}
            aria-label={ACCENT_NAV_LINK.ariaLabel}
            prefetch={false}
          >
            {ACCENT_NAV_LINK.title}
            <ExternalLink aria-hidden="true" />
          </LinkButton>
          <BurgerButton />
        </div>
      </div>
    </header >
  );
}

