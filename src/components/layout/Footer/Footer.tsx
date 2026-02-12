import { useId } from 'react';
import style from './Footer.module.css';
import { SITE_NAME } from '@/config/home.config';


export function Footer() {
  const id = useId();
  return (
    <footer role="contentinfo" className={style.footer} aria-labelledby={id}>
      <p className={style.copyright} id={id}>
        <span>{`© ${new Date().getFullYear()} ${SITE_NAME}.`}</span>
        <span>Всі права захищені.</span>
      </p>
    </footer>
  );
}
