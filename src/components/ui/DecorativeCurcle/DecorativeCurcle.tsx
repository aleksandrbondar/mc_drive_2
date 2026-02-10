import styles from "./DecorativeCurcle.module.css";

export function DecorativeCurcle({ className }: { className?: string }) {
  return (
    <span className={`${styles.curcle} ${className ?? ''}`} aria-hidden="true" />
  );
}


