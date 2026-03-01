import { ComponentProps, ElementType, JSX } from "react";
import styles from "./ShadowWrapper.module.css";

type HTMLAttribute = keyof JSX.IntrinsicElements;

type ShadowWrapperOwnProps<T extends HTMLAttribute = "div"> = {
  as?: T;
  variant?: "default" | "accent" | "imageWrapper";
};

type ShadowWrapperProps<T extends HTMLAttribute = "div"> = ShadowWrapperOwnProps<T> &
  Omit<ComponentProps<T>, keyof ShadowWrapperOwnProps<T>>;

export function ShadowWrapper<T extends HTMLAttribute = "div">({
  as,
  children,
  className,
  variant = "default",
  ...props
}: ShadowWrapperProps<T>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      className={`${styles.shadowWrapper} ${styles[variant]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </Component>
  );
}