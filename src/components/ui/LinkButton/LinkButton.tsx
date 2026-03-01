import Link from "next/link";
import styles from "./LinkButton.module.css";
import shadowStyles from "@/components/ui/ShadowWrapper/ShadowWrapper.module.css";
import { ComponentProps } from "react";

type LinkProps = ComponentProps<typeof Link>;

export function LinkButton({
  children,
  className,
  ...linkProps }: LinkProps) {
  return (
    <Link
      draggable={false}
      role="link"
      className={`${shadowStyles.shadowWrapper} ${shadowStyles.accent} ${styles.link} ${className ?? ''}`}
      {...linkProps}
    >
      {children}
    </Link>
  );
}


