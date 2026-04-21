import { RefObject } from "react";
import styles from "./NavbarHighlight.module.css";

interface NavbarHighlightProps {
  highlightRef: RefObject<HTMLDivElement | null> | null;
}

export function NavbarHighlight({ highlightRef }: NavbarHighlightProps) {
  const initStyle = { top: "50%", left: "50%", blockSize: 0, inlineSize: 0, opacity: 0 };
  return (
    <span
      style={initStyle}
      ref={highlightRef}
      className={styles.highlight}
      aria-hidden="true"></span>
  );
}