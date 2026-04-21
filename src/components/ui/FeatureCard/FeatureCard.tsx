'use client';

import {
  useId,
  createContext,
  useContext,
} from 'react';
import styles from './FeatureCard.module.css';
import type {
  FeatureCardContextValue,
  FeatureCardProps,
  FeatureCardTitleProps,
  FeatureCardImageWrapperProps,
  FeatureCardDescriptionProps,
  FeatureCardContentProps
} from './types';
import { useFeatureCardGridContext, useFeatureCardGridItemAlign, useFeatureCardGridLines } from '@/hooks';
import clsx from 'clsx';

const FeatureCardContext = createContext<FeatureCardContextValue | null>(null);

function useFeatureCardContext() {
  const context = useContext(FeatureCardContext);
  if (!context) {
    throw new Error('FeatureCard.* components must be used within a FeatureCard component');
  }
  return context;
}

export function FeatureCardRoot({ children, className, index, ...props }: FeatureCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const grid = useFeatureCardGridContext();
  const gridRef = grid?.gridRef ?? null;

  const alignClass = useFeatureCardGridItemAlign({
    gridRef, index: index ?? -1, alignClassNames: {
      first: styles.selfStart,
      middle: styles.selfCenter,
      last: styles.selfEnd
    }
  });

  const { showVerticalLine, showHorizontalLine } = useFeatureCardGridLines(
    gridRef,
    index ?? -1
  );

  const composedClassName = clsx(
    styles.card,
    showVerticalLine && styles.verticalLine,
    showHorizontalLine && styles.horizontalLine,
    alignClass,
    className
  );

  return (
    <FeatureCardContext.Provider value={{ titleId, descriptionId }}>
      <li
        className={composedClassName}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        {...props}
      >
        <div className={styles.cardInner}>
          {children}
        </div>
      </li>
    </FeatureCardContext.Provider>
  );
}

export function FeatureCardImageWrapper({
  className,
  children,
  ...props
}: FeatureCardImageWrapperProps) {
  return (
    <div
      className={`${styles.imageWrapper} ${className ?? ''}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function FeatureCardContent({ children, className, ...props }: FeatureCardContentProps) {
  return (
    <div className={`${styles.content} ${className ?? ''}`} {...props}>
      {children}
    </div>
  );
}

export function FeatureCardTitle({ children, className, ...props }: FeatureCardTitleProps) {
  const { titleId } = useFeatureCardContext();
  return (
    <h3
      id={titleId}
      className={`${styles.title} ${className ?? ''}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function FeatureCardDescription({ children, className, ...props }: FeatureCardDescriptionProps) {
  const { descriptionId } = useFeatureCardContext();
  return (
    <p
      id={descriptionId}
      className={`${styles.description} ${className ?? ''}`}
      {...props}
    >
      {children}
    </p>
  );
}