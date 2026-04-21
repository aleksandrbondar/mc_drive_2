'use client';

import {
  useRef,
  Children,
  isValidElement,
  cloneElement,
  type ReactElement,
  type ComponentProps
} from 'react';
import styles from './FeatureCardGrid.module.css';
import type { FeatureCardProps } from '../FeatureCard/types';
import clsx from 'clsx';
import { FeatureCardGridContext } from '@/hooks';

export interface FeatureCardGridProps extends ComponentProps<'ul'> {
  children: React.ReactNode;
}

export function FeatureCardGridRoot({ children, className, ...props }: FeatureCardGridProps) {
  const gridRef = useRef<HTMLUListElement>(null);

  const indexedChildren = Children.map(children, (child, index) => {
    if (isValidElement(child)) {
      return cloneElement(child as ReactElement<FeatureCardProps>, { index });
    }
    return child;
  });

  const composedClassName = clsx(
    styles.list,
    className
  );

  return (
    <FeatureCardGridContext.Provider value={{ gridRef }}>
      <ul
        ref={gridRef}
        role="list"
        className={composedClassName}
        {...props}
      >
        {indexedChildren}
      </ul>
    </FeatureCardGridContext.Provider>
  );
}