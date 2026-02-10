import { PingDot } from '../PingDot';
import styles from './HeroBrandText.module.css';

interface HeroBrandTextProps {
  primary: string;
  accent: string;
  dataGsap?: string;
}

export function HeroBrandText({ primary, accent, dataGsap }: HeroBrandTextProps) {
  return (
    <div className={styles.container} data-gsap={dataGsap} role="text" aria-label={`${primary} ${accent}`}>
      <PingDot />

      <p className={styles.text} aria-hidden="true">
        <span className={styles.primary}>{primary}</span>
        <span className={styles.accent}>{accent}</span>
      </p>
    </div>
  );
}