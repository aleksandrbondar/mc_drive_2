'use client';

import { createContext, RefObject, useContext } from 'react';

export interface CardGridContextValue {
  gridRef: RefObject<HTMLUListElement | null>;
}

export const FeatureCardGridContext = createContext<CardGridContextValue | null>(null);

export function useFeatureCardGridContext() {
  return useContext(FeatureCardGridContext);
}