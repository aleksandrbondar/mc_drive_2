import { ComponentProps } from 'react';
import styles from './AnimatedWords.module.css';
import { generateKeyframes, SetAnimationDuration } from './animatedWords.utils';

interface AnimatedWordsProps extends ComponentProps<'span'> {
  className?: string;
  arrayLength: number;
  children?: React.ReactNode;
}

export function AnimatedWords({ children, className, arrayLength, ...props }: AnimatedWordsProps) {

  if (arrayLength === 0) { return null; }
  if (arrayLength === 1) {
    return (
      <>{children}</>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: generateKeyframes(arrayLength) }} />

      <span
        className={`${styles.wrapper} ${className ?? ''}`}
        {...props}
      >
        <span
          className={styles.container}
          style={SetAnimationDuration(arrayLength)}
        >
          {children}
        </span>
      </span>
    </>
  );
}