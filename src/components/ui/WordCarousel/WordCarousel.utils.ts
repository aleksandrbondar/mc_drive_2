import type { CSSProperties } from 'react';

const SECONDS_PER_WORD = 3.5;
const HOLD_RATIO = 0.78;

export function generateKeyframes(wordCount: number): string {
  if (wordCount <= 0) return '';

  const totalSteps = wordCount + 1;
  const segmentSize = 100 / wordCount;
  const stepHeight = 100 / totalSteps;

  const frames: string[] = [];

  for (let i = 0; i < wordCount; i++) {
    const segStart = Math.round(segmentSize * i);
    const holdEnd = Math.round(segStart + segmentSize * HOLD_RATIO);
    const translateY = -(stepHeight * i);

    if (i === 0) {
      frames.push(`0%, ${holdEnd}% { transform: translateY(0); }`);
    } else {
      frames.push(`${segStart}%, ${holdEnd}% { transform: translateY(${translateY.toFixed(3)}%); }`);
    }
  }

  const lastTranslateY = -(stepHeight * wordCount);
  frames.push(`100% { transform: translateY(${lastTranslateY.toFixed(3)}%); }`);

  return `@keyframes heroScroll${wordCount} {\n  ${frames.join('\n  ')}\n}`;
}

export function SetAnimationDuration(wordsCount: number): CSSProperties {
  return {
    animationName: `heroScroll${wordsCount}`,
    animationDuration: `${wordsCount * SECONDS_PER_WORD}s`,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
    animationDelay: '1s',
  };
}
