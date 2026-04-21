'use client';
import { useRef, useCallback, useEffect, RefObject } from 'react';
import { usePathname } from 'next/navigation';
import { useNavbarStore } from '@/store/navbarStore';

// Delay before closing navbar on route change in milliseconds
const NAVBAR_CLOSE_DELAY = 300;

interface UseNavbarReturn {
  navbarRef: RefObject<HTMLDivElement | null>;
  highlightRef: RefObject<HTMLDivElement | null>;
  updateHighlight: (targetLink?: HTMLElement | null) => void;
}

export function useNavbar(): UseNavbarReturn {
  const navbarRef = useRef<HTMLDivElement | null>(null);
  const highlightRef = useRef<HTMLDivElement | null>(null);

  const pathname = usePathname();
  const { isOpen, close } = useNavbarStore();

  // Lock body scroll when navbar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Function to update highlight with built-in RAF
  const updateHighlight = useCallback((targetLink?: HTMLElement | null) => {
    const highlight = highlightRef.current;
    const navbar = navbarRef.current;
    if (!highlight || !navbar) return;

    const activeLink = targetLink ?? navbar.querySelector('[data-active="true"]') as HTMLElement | null;
    if (!activeLink) return;

    const { offsetLeft, offsetWidth, offsetTop, offsetHeight } = activeLink;

    requestAnimationFrame(() => {
      Object.assign(highlight.style, {
        left: `${offsetLeft}px`,
        top: `${offsetTop}px`,
        inlineSize: `${offsetWidth}px`,
        blockSize: `${offsetHeight}px`
      });
    });

    setTimeout(() => {
      // Fade in highlight after position update
      if (highlight) {
        highlight.style.opacity = '1';
      }
    }, NAVBAR_CLOSE_DELAY);
  }, []);

  // Close navbar when pathname changes
  useEffect(() => {
    const timer = setTimeout(() => close(), NAVBAR_CLOSE_DELAY);
    updateHighlight();
    return () => clearTimeout(timer);
  }, [pathname, updateHighlight, close]);

  // Navbar event initialization
  useEffect(() => {
    updateHighlight();
  }, [updateHighlight]);

  // Navbar event resize
  useEffect(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;

    const resizeObserver = new ResizeObserver(() => {
      updateHighlight();
    });

    resizeObserver.observe(navbar);

    return () => {
      resizeObserver.disconnect();
    };
  }, [updateHighlight]);

  return { navbarRef, highlightRef, updateHighlight };
}