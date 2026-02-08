'use client';
import { useState, useEffect } from 'react';

export const DevCurrectRemHelper = () => {
  const [remInPx, setRemInPx] = useState('0');

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;

    const updateRem = () => {
      const fontSize = window.getComputedStyle(document.documentElement).fontSize;
      setRemInPx(fontSize);
    };

    updateRem();

    window.addEventListener('resize', updateRem);
    return () => window.removeEventListener('resize', updateRem);
  }, []);

  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1rem',
      left: '4rem',
      zIndex: 100,
      pointerEvents: 'none',
      fontFamily: 'monospace',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      color: '#00ff00',
      padding: '0.5rem',
      fontSize: '1rem',
      borderRadius: '0.5rem',
    }}>
      <div>1rem = {remInPx}</div>
    </div>
  );
};