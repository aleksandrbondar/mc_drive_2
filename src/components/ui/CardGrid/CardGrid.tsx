'use client';

import {
  useRef,
  Children,
  isValidElement,
  cloneElement,
  type ReactElement,
  type ComponentProps
} from 'react';
import styles from './CardGrid.module.css';
import type { CardProps } from '../Card/types';
import clsx from 'clsx';
import { CardGridContext } from '@/hooks';

export interface CardGridProps extends ComponentProps<'ul'> {
  children: React.ReactNode;
}

export function CardGridRoot({ children, className, ...props }: CardGridProps) {
  const gridRef = useRef<HTMLUListElement>(null);

  const indexedChildren = Children.map(children, (child, index) => {
    if (isValidElement(child)) {
      return cloneElement(child as ReactElement<CardProps>, { index });
    }
    return child;
  });

  const composedClassName = clsx(
    styles.list,
    className
  );

  return (
    <CardGridContext.Provider value={{ gridRef }}>
      <ul
        ref={gridRef}
        role="list"
        className={composedClassName}
        {...props}
      >
        {indexedChildren}
      </ul>
    </CardGridContext.Provider>
  );
}