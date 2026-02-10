import Link from "next/link";
import { UrlObject } from "url";
import styles from "./LinkButton.module.css";
import { ExternalLink } from "lucide-react";

interface LinkButtonProps {
  href: UrlObject;
  children: React.ReactNode;
  dataGsap?: string;
  linkIcon?: boolean;
  className?: string;
  prefetch?: boolean;
  ariaLabel: string;
}

export function LinkButton({ href, children, dataGsap, linkIcon, className, prefetch, ariaLabel }: LinkButtonProps) {
  const getAriaLabel = () => {
    if (ariaLabel) return ariaLabel;
    if (typeof children === "string") return children;
    return "Перейти на сторінку";
  };

  return (
    <div className={styles.container} data-gsap={dataGsap}>
      <Link
        aria-label={getAriaLabel()}
        href={href}
        prefetch={prefetch}
        className={`${styles.link} ${className ?? ""}`}
      >
        {children}
        {linkIcon ?? <ExternalLink className={styles.icon} aria-hidden="true" />}
      </Link>
    </div>
  );
}


