import styles from "./SplitContainer.module.css";
import { ComponentProps } from "react";
import clsx from "clsx";

function SplitContainerRoot({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={clsx(styles.container, className)} {...props}>
      {children}
    </div>
  );
}

function SplitContainerContent({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={clsx(styles.contentWrapper, className)} {...props}>
      {children}
    </div>
  );
}

function SplitContainerImage({ children, className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={clsx(styles.imageWrapper, className)} {...props}>
      {children}
    </div>
  );
}

const SplitContainer = Object.assign(SplitContainerRoot, {
  ContentWrapper: SplitContainerContent,
  ImageWrapper: SplitContainerImage,
});

export { SplitContainer, SplitContainerContent, SplitContainerImage };
