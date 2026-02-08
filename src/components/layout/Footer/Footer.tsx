import { useId } from 'react';
import style from './Footer.module.css';


export function Footer() {
  const id = useId();
  return (
    <footer className={style.footer} aria-labelledby={id}>
      <div className={style.copyright} id={id}>
        <p className={style.paragraph}>{`© ${new Date().getFullYear()} ${process.env.PROJECT_NAME}.`}</p>
        <p className={style.paragraph}>Всі права захищені.</p>
      </div>
    </footer>
  );
}
