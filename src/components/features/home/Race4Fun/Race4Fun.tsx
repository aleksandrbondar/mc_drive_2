import { Section } from '@/components/layout';
import { TileCard, InfoBar, TileGrid } from '@/components/ui';
import { RACE4FUN_DESCRIPTION, RACE4FUN_LIST, RACE4FUN_LIST_ARIA_LABEL, RACE4FUN_REDIRECT, RACE4FUN_TITLE } from '@/config/public/home';
import { scrollReveal, sortArray } from '@/utils';
import clsx from 'clsx';
import DOMPurify from 'isomorphic-dompurify';
import { useId } from 'react';
import styles from './Race4Fun.module.css';

const sortedRace4FunList = sortArray(RACE4FUN_LIST, 'order');

export function Race4Fun() {
  const sectionAriaId = useId();
  return (
    <Section aria-labelledby={sectionAriaId}>
      <h2
        id={sectionAriaId}
        {...scrollReveal('fade-up')}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(RACE4FUN_TITLE) }
        }
      />
      <p
        className={styles.description}
        {...scrollReveal('fade-up')}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(RACE4FUN_DESCRIPTION) }
        }
      />

      <TileGrid
        aria-label={RACE4FUN_LIST_ARIA_LABEL}>
        {sortedRace4FunList.map(item => (
          <TileCard
            className={styles.gridItem}
            key={item.order}
            variant={item.variant}
            {...scrollReveal('fade-up')}
          >
            <TileCard.Icon name={item.icon} />
            <h4 className={clsx(styles.gridItemHeader, {
              [styles.itemHeaderDefault]: item.variant === 'default',
              [styles.itemHeaderAccent]: item.variant === 'accent',
            })}>{item.title}</h4>
          </TileCard>
        ))}
      </TileGrid>

      <InfoBar {...scrollReveal('fade-up')}>
        <InfoBar.Icon name="info" aria-hidden="true" />
        <InfoBar.Title>{RACE4FUN_REDIRECT.description}</InfoBar.Title>
        <InfoBar.Link
          href={{ pathname: RACE4FUN_REDIRECT.link.url }}
          aria-label={RACE4FUN_REDIRECT.link.ariaLabel}
          prefetch={false}
        >
          {RACE4FUN_REDIRECT.link.text}
        </InfoBar.Link>
      </InfoBar>
    </Section >
  );
}