import styles from "./InfoBar.module.css";
import { ComponentProps } from "react";
import { DynamicIcon } from 'lucide-react/dynamic';
import clsx from "clsx";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function InfoBarRoot({ children, className, ...props }: ComponentProps<"li">) {
  return (
    <li className={clsx(styles.infoBar, className)} {...props}>
      {children}
    </li>
  );
}

export function InfoBarIcon(
  { name,
    className,
    ...props
  }: ComponentProps<typeof DynamicIcon>) {

  return (
    <DynamicIcon
      name={name}
      className={clsx(styles.icon, className)}
      {...props}
    />
  );
}

export function InfoBarTitle({ children, className, ...props }: ComponentProps<"p">) {
  return (
    <p className={clsx(styles.title, className)} {...props}>
      {children}
    </p>
  );
}

export function InfoBarLink({ children, className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={clsx(styles.link, className)} {...props}>
      {children}
      <ExternalLink className={styles.linkIcon} aria-hidden="true" />
    </Link>
  );
}