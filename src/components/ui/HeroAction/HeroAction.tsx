import { ComponentProps } from 'react';
import styles from './HeroAction.module.css';
import { generateKeyframes, getAnimationStyle } from './heroAction.utils';

interface HeroActionProps extends ComponentProps<'div'> {
  prefixText: string;
  words: readonly string[];
  suffixText: string;
  className?: string;
}

export function HeroAction({ prefixText, words, suffixText, className, ...props }: HeroActionProps) {
  const animatedWords = [...words, words[0]];
  const ariaLabel = `${prefixText} ${words.join(', ')} ${suffixText}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: generateKeyframes(words.length) }} />

      <p
        className={`${styles.heroAction} ${className ?? ''}`}
        role="text"
        aria-label={ariaLabel}
        {...props}
      >
        <span className={styles.staticWord} aria-hidden="true">
          {prefixText}
        </span>

        <span className={styles.animatedWrapper} aria-hidden="true">
          <span
            className={styles.animatedContainer}
            style={getAnimationStyle(words.length)}
          >
            {animatedWords.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className={styles.animatedWord}
              >
                {word}
              </span>
            ))}
          </span>
        </span>

        <span className={styles.staticWord} aria-hidden="true">
          {suffixText}
        </span>
      </p>
    </>
  );
}