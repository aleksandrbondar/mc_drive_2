'use client';

import { useGridLayout } from '@/hooks';
import type { RefObject } from 'react';


interface GridLineFlags {
  showVerticalLine: boolean;
  showHorizontalLine: boolean;
}

export function useGridLines(
  containerRef: RefObject<HTMLElement | null> | null,
  index: number
): GridLineFlags {
  const { columns, totalItems } = useGridLayout(containerRef);

  if (!containerRef || index < 0 || totalItems === 0) {
    return { showVerticalLine: false, showHorizontalLine: false };
  }

  const row = Math.floor(index / columns);
  const col = index % columns;

  const isLastInRow = col === columns - 1;
  const isLastItem = index === totalItems - 1;
  const isFirstRow = row === 0;

  return {
    showVerticalLine: !isLastInRow && !isLastItem,
    showHorizontalLine: !isFirstRow,
  };
}