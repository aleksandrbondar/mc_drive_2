'use client';

import { useEffect, useState, useCallback, type RefObject } from 'react';

interface FeatureCardGridLayout {
  columns: number;
  rows: number;
  totalItems: number;
}

export function useFeatureCardGridLayout(
  containerRef: RefObject<HTMLElement | null> | null
): FeatureCardGridLayout {
  const [layout, setLayout] = useState<FeatureCardGridLayout>({
    columns: 1,
    rows: 1,
    totalItems: 0,
  });

  const calculateLayout = useCallback(() => {
    const container = containerRef?.current;
    if (!container) return;

    const children = Array.from(container.children) as HTMLElement[];
    if (children.length === 0) return;

    const firstChildTop = children[0].getBoundingClientRect().top;
    let columns = 0;

    for (const child of children) {
      if (child.getBoundingClientRect().top === firstChildTop) {
        columns++;
      } else {
        break;
      }
    }

    const totalItems = children.length;
    const rows = Math.ceil(totalItems / columns);

    setLayout((prev) => {
      if (
        prev.columns === columns &&
        prev.rows === rows &&
        prev.totalItems === totalItems
      ) {
        return prev;
      }
      return { columns, rows, totalItems };
    });
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    calculateLayout();

    const observer = new ResizeObserver(() => {
      calculateLayout();
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [containerRef, calculateLayout]);
  return layout;
}