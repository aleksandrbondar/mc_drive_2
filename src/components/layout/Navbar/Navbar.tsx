'use client';
import styles from './Navbar.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNavbar } from './useNavbar';
import { useNavbarIsOpen } from '@/store/navbarStore';
import { LinkButton, NavbarHighlight, ShadowWrapper } from '@/components/ui';
import { ACCENT_NAV_LINK, NAV_LINKS } from '@/config/home';
import type { Route } from 'next';
import { ExternalLink } from 'lucide-react';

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
    <ShadowWrapper
      as="nav"
      ref={navbarRef}
      className={styles.navbar}
      data-open={isOpen || undefined}
      role="navigation"
      aria-label="Головна навігація"
    >
      <NavbarHighlight highlightRef={highlightRef} />

      {sortedNavLinks.map((link) => {
        const isActive = pathname === link.url;
        return (
          <Link
            role="link"
            key={link.url}
            href={link.url}
            title={link.title}
            aria-label={link.title}
            aria-current={isActive ? 'page' : undefined}
            prefetch={true}
            className={styles.link}
            data-navlink="true"
            data-active={isActive || undefined}
            onClick={(e) => updateHighlight(e.currentTarget)}
            onMouseEnter={(e) => updateHighlight(e.currentTarget)}
            onMouseLeave={() => updateHighlight()}
            onFocus={(e) => updateHighlight(e.currentTarget)}
            onBlur={() => updateHighlight()}
            onTouchStart={(e) => updateHighlight(e.currentTarget)}
          >
            {link.label}
          </Link>
        );
      })}

      <LinkButton
        role="link"
        href={{ pathname: ACCENT_NAV_LINK.url }}
        className={styles.accentLink}
        aria-label={ACCENT_NAV_LINK.ariaLabel}
        prefetch={false}
      >
        {ACCENT_NAV_LINK.title}
        <ExternalLink aria-hidden="true" />
      </LinkButton>

    </ShadowWrapper>
  );
}