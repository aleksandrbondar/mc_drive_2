'use client';

import clsx from 'clsx';
import { ComponentProps } from 'react';
import styles from './TileGrid.module.css';
import { useRef } from 'react';
import { useFeatureCardGridLayout } from '@/hooks';

export function TileGrid({ children, className, ...props }: ComponentProps<'ul'>) {
  const containerRef = useRef<HTMLUListElement>(null);
  const layout = useFeatureCardGridLayout(containerRef);
  console.log('Grid Layout:', layout);
  return (
    <ul
      ref={containerRef}
      className={clsx(styles.grid, className)}
      {...props}>
      {children}
    </ul>
  );
}