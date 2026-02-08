import { PingDot } from '../PingDot';
import styles from './HeroBrandText.module.css';

export function HeroBrandText() {
  return (
    <div className={styles.tagContainer}>
      <div className={styles.tag} role="text" aria-label="Multilingual Center Drive">
        <PingDot />

        <p className={styles.brandText} aria-hidden="true">
          <span className={styles.brandPrimary}>Multilingual</span>
          <span className={styles.brandAccent}>Center Drive</span>
        </p>
      </div>
    </div>
  );
}