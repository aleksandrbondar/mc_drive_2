'use client';

import { useFeatureCardGridLayout } from '@/hooks';
import type { RefObject } from 'react';

type alignClassNames = {
  first: string;
  middle: string;
  last: string;
};

interface UseFeatureCardGridItemAlignOptions {
  gridRef: RefObject<HTMLElement | null> | null;
  index: number;
  alignClassNames: alignClassNames;
}

type FeatureCardGridItemAlignResult = alignClassNames[keyof alignClassNames];

export function useFeatureCardGridItemAlign({
  gridRef,
  index,
  alignClassNames
}: UseFeatureCardGridItemAlignOptions
): FeatureCardGridItemAlignResult {
  const { columns, totalItems } = useFeatureCardGridLayout(gridRef);
  const { first, middle, last } = alignClassNames;

  if (!gridRef || index < 0 || totalItems === 0 || columns === 0) {
    return middle;
  }

  const col = index % columns;

  const row = Math.floor(index / columns);
  const rowStart = row * columns;
  const rowEnd = Math.min(rowStart + columns - 1, totalItems - 1);
  const itemsInRow = rowEnd - rowStart + 1;

  if (itemsInRow === 1) {
    return middle;
  }

  if (col === 0) {
    return last;
  }

  if (index === rowEnd) {
    return first;
  }

  return middle;
}