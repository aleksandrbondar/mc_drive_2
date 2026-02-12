import { ComponentProps } from 'react';
import styles from './AnimatedWords.module.css';
import { generateKeyframes, SetAnimationDuration } from './animatedWords.utils';

interface AnimatedWordsProps extends ComponentProps<'span'> {
  className?: string;
  wordsArray: readonly string[];
}

export function AnimatedWords({ className, wordsArray, ...props }: AnimatedWordsProps) {

  if (wordsArray.length === 0) { return null; }
  if (wordsArray.length === 1) {
    return (
      <span className={`${styles.word} ${className ?? ''}`} {...props}>
        {wordsArray[0]}
      </span>
    );
  }

  const animatedWords = [...wordsArray, wordsArray[0]];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: generateKeyframes(wordsArray.length) }} />

      <span
        className={`${styles.wrapper} ${className ?? ''}`}
        {...props}
      >
        <span
          className={styles.container}
          style={SetAnimationDuration(wordsArray.length)}
        >
          {animatedWords.map((word, index) => (
            <span key={`${word}-${index}`} className={styles.word}>
              {word}
            </span>
          ))}
        </span>
      </span>
    </>
  );
}