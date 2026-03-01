'use client';

import {
  useId,
  createContext,
  useContext,
} from 'react';
import styles from './Card.module.css';
import type {
  CardContextValue,
  CardProps,
  CardTitleProps,
  CardImageWrapperProps,
  CardDescriptionProps,
  CardContentProps
} from './types';
import { useCardGridContext, useGridItemAlign, useGridLines } from '@/hooks';
import clsx from 'clsx';
import { ShadowWrapper } from '../ShadowWrapper';

const CardContext = createContext<CardContextValue | null>(null);

function useCardContext() {
  const context = useContext(CardContext);
  if (!context) {
    throw new Error('Card.* components must be used within a Card component');
  }
  return context;
}

export function CardRoot({ children, className, index, ...props }: CardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const grid = useCardGridContext();
  const gridRef = grid?.gridRef ?? null;

  const alignClass = useGridItemAlign({
    gridRef, index: index ?? -1, alignClassNames: {
      first: styles.selfStart,
      middle: styles.selfCenter,
      last: styles.selfEnd
    }
  });

  const { showVerticalLine, showHorizontalLine } = useGridLines(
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
    <CardContext.Provider value={{ titleId, descriptionId }}>
      <ShadowWrapper
        as='li'
        variant='default'
        className={composedClassName}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        {...props}
      >
        {children}
      </ShadowWrapper>
    </CardContext.Provider>
  );
}

export function CardImageWrapper({
  className,
  children,
  ...props
}: CardImageWrapperProps) {
  return (
    <div
      className={`${styles.imageWrapper} ${className ?? ''}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className, ...props }: CardContentProps) {
  return (
    <div className={`${styles.content} ${className ?? ''}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }: CardTitleProps) {
  const { titleId } = useCardContext();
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

export function CardDescription({ children, className, ...props }: CardDescriptionProps) {
  const { descriptionId } = useCardContext();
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