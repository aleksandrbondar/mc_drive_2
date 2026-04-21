import styles from './PingDot.module.css';

export function PingDot() {
  return (
    <span
      className={styles.dot}
      aria-hidden="true"
      role="presentation"
    />
  );
}