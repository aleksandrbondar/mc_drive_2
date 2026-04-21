import { useId } from 'react';
import style from './Footer.module.css';
import { FOOTER_COPYRIGHT, FOOTER_SITE_NAME } from '@/config/public';


export function Footer() {
  const id = useId();
  return (
    <footer role="contentinfo" className={style.footer} aria-labelledby={id}>
      <p className={style.copyright} id={id}>
        <span>{FOOTER_SITE_NAME}</span>
        <span>{FOOTER_COPYRIGHT}</span>
      </p>
    </footer>
  );
}
