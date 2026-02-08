'use client';
import styles from './Navbar.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNavbar } from './useNavbar';
import { useNavbarIsOpen } from '@/store/navbarStore';
import { LinkButton, NavbarHighlight } from '@/components/ui';
import type { Route } from 'next';

interface NavLink {
  url: Route;
  label: string;
  title: string;
  order: number;
}

const navLinks: NavLink[] = [
  { title: 'Головна сторінка', label: 'Головна', url: '/', order: 1 },
  { title: 'Про Центр', label: 'Про Центр', url: '/about', order: 2 },
  { title: 'Вибрати тип навчання', label: 'Навчання', url: '/courses', order: 3 },
  { title: 'Система "Гіпердрайв"', label: 'Гіпердрайв', url: '/hyperdrive', order: 4 },
  { title: 'Програма "Race4Fun"', label: 'Race4Fun', url: '/race4fun', order: 5 },
  { title: 'Контакт з Центром', label: 'Контакт', url: '/contact', order: 6 },
];

const sortedNavLinks = navLinks.sort((a, b) => a.order - b.order);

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