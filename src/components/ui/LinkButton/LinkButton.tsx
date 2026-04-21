import Link from "next/link";
import styles from "./LinkButton.module.css";
import { ComponentProps } from "react";
import clsx from "clsx";

type LinkProps = ComponentProps<typeof Link> & {
  shadow?: boolean;
};

export function LinkButton({
  children,
  className,
  shadow = false,
  ...linkProps }: LinkProps) {
  return (
    <Link
      draggable={false}
      role="link"
      className={clsx(styles.link, shadow && styles.shadow, className)}
      {...linkProps}
    >
      {children}
    </Link>
  );
}


