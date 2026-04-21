import { ComponentProps } from 'react';
import styles from './WordCarousel.module.css';
import { generateKeyframes, SetAnimationDuration } from './WordCarousel.utils';
import clsx from 'clsx';

interface WordCarouselProps extends ComponentProps<'span'> {
  arrayLength: number;
}

export function WordCarouselWrapper({ children, className, arrayLength, ...props }: WordCarouselProps) {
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
        className={clsx(styles.wrapper, className)}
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

export function WordCarouselItem({ children, className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={clsx(styles.item, className)}
      {...props}
    >
      {children}
    </span>
  );
}