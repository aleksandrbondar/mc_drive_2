'use client';

import { createContext, RefObject, useContext } from 'react';

export interface CardGridContextValue {
  gridRef: RefObject<HTMLUListElement | null>;
}

export const CardGridContext = createContext<CardGridContextValue | null>(null);

export function useCardGridContext() {
  return useContext(CardGridContext);
}