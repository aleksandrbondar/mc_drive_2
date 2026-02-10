'use client';
import styles from './Navbar.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNavbar } from './useNavbar';
import { useNavbarIsOpen } from '@/store/navbarStore';
import { LinkButton, NavbarHighlight } from '@/components/ui';
import { NAV_LINKS } from '@/config/home';
import type { Route } from 'next';

interface NavLink {
  url: Route;
  label: string;
  title: string;
  order: number;
}

const sortedNavLinks = (NAV_LINKS as NavLink[]).sort((a, b) => a.order - b.order);

export function Navbar() {
  const pathname = usePathname();
  const isOpen = useNavbarIsOpen();
  const { navbarRef, highlightRef, updateHighlight } = useNavbar();

  return (
    <nav
      ref={navbarRef}
      className={styles.navbar}
      data-open={isOpen || undefined}
    >
      <NavbarHighlight highlightRef={highlightRef} />

      {sortedNavLinks.map((link) => {
        const isActive = pathname === link.url;
        return (
          <Link
            key={link.url}
            href={link.url}
            title={link.title}
            aria-label={link.title}
            aria-current={isActive ? 'page' : undefined}
            prefetch={true}
            className={styles.link}
            data-navlink="true"
            data-active={isActive || undefined}
            onMouseEnter={(e) => updateHighlight(e.currentTarget)}
            onFocus={(e) => updateHighlight(e.currentTarget)}
            onMouseLeave={() => updateHighlight()}
            onBlur={() => updateHighlight()}
            onClick={(e) => {
              updateHighlight(e.currentTarget)
              sessionStorage.setItem('isNavLinkClicked', 'true');
            }}>
            {link.label}
          </Link>
        );
      })}

      <LinkButton
        href={{ pathname: '/some-path' }}
        prefetch={false}
        className={styles.personalLink}>
        Особистий кабінет
      </LinkButton>

    </nav>
  );
}