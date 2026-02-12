import Link from "next/link";
import styles from "./LinkButton.module.css";
import { ComponentProps } from "react";

type LinkProps = ComponentProps<typeof Link>;

export function LinkButton({
  children,
  className,
  ...linkProps }: LinkProps) {
  return (
    <Link
      {...linkProps}
      className={`${styles.link} ${className ?? ''}`}
    >
      {children}
    </Link>
  );
}


